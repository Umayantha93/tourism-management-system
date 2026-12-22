<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SendMessage;
use App\Http\Controllers\Controller;
use App\Http\Requests\ReplyMessageRequest;
use App\Models\Message;
use App\Models\MessageThread;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class MessageController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', MessageThread::class);

        return Inertia::render('Admin/Messages/Index', [
            'threads' => $this->threads($this->viewerId()),
        ]);
    }

    public function show(MessageThread $thread): Response
    {
        $this->authorize('view', $thread);
        $this->markRead($thread, $this->viewerId());

        $thread->load(['customer', 'messages.sender']);

        return Inertia::render('Admin/Messages/Show', [
            'threads' => $this->threads($this->viewerId()),
            'thread' => [
                ...Payload::thread($thread),
                'messages' => $thread->messages->map(fn (Message $message) => Payload::message($message, $this->viewerId()))->values()->all(),
            ],
        ]);
    }

    public function reply(ReplyMessageRequest $request, MessageThread $thread, SendMessage $action): RedirectResponse
    {
        $action->handle($request->user(), $thread, $request->validated('body'));

        return back()->with('success', 'Reply sent.');
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function threads(int $viewerId): array
    {
        return MessageThread::query()
            ->with('customer:id,name')
            ->withCount(['messages as unread_count' => fn ($query) => $query->where('sender_id', '!=', $viewerId)->whereNull('read_at')])
            ->latest('last_message_at')
            ->get()
            ->map(fn (MessageThread $thread) => Payload::thread($thread))
            ->values()
            ->all();
    }

    private function markRead(MessageThread $thread, int $viewerId): void
    {
        $thread->messages()
            ->where('sender_id', '!=', $viewerId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);
    }

    private function viewerId(): int
    {
        return (int) request()->user()->id;
    }
}
