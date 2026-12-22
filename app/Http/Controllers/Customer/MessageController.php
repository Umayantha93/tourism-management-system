<?php

namespace App\Http\Controllers\Customer;

use App\Actions\SendMessage;
use App\Http\Controllers\Controller;
use App\Http\Requests\Customer\StoreThreadRequest;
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

        return Inertia::render('Customer/Messages/Index', [
            'threads' => $this->threads(),
        ]);
    }

    public function show(MessageThread $thread): Response
    {
        $this->authorize('view', $thread);
        $viewerId = (int) request()->user()->id;

        $thread->messages()
            ->where('sender_id', '!=', $viewerId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        $thread->load(['customer', 'messages.sender']);

        return Inertia::render('Customer/Messages/Show', [
            'threads' => $this->threads(),
            'thread' => [
                ...Payload::thread($thread),
                'messages' => $thread->messages->map(fn (Message $message) => Payload::message($message, $viewerId))->values()->all(),
            ],
        ]);
    }

    public function store(StoreThreadRequest $request, SendMessage $action): RedirectResponse
    {
        $message = $action->handle($request->user(), null, $request->validated('body'), $request->validated('subject'));

        return redirect()->route('customer.messages.show', $message->thread)->with('success', 'Message sent.');
    }

    public function reply(ReplyMessageRequest $request, MessageThread $thread, SendMessage $action): RedirectResponse
    {
        $action->handle($request->user(), $thread, $request->validated('body'));

        return back()->with('success', 'Message sent.');
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function threads(): array
    {
        $viewerId = (int) request()->user()->id;

        return request()->user()->messageThreads()
            ->with('customer:id,name')
            ->withCount(['messages as unread_count' => fn ($query) => $query->where('sender_id', '!=', $viewerId)->whereNull('read_at')])
            ->latest('last_message_at')
            ->get()
            ->map(fn (MessageThread $thread) => Payload::thread($thread))
            ->values()
            ->all();
    }
}
