<?php

namespace App\Actions;

use App\Models\Message;
use App\Models\MessageThread;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SendMessage
{
    public function handle(User $sender, ?MessageThread $thread, string $body, ?string $subject = null): Message
    {
        return DB::transaction(function () use ($sender, $thread, $body, $subject) {
            if ($thread === null) {
                if (! $sender->isCustomer()) {
                    throw ValidationException::withMessages([
                        'subject' => 'Only a customer can start a conversation.',
                    ]);
                }

                $thread = MessageThread::query()->create([
                    'customer_id' => $sender->id,
                    'subject' => $subject,
                    'last_message_at' => now(),
                ]);
            }

            $message = $thread->messages()->create([
                'sender_id' => $sender->id,
                'body' => $body,
            ]);

            $thread->forceFill(['last_message_at' => now()])->save();

            return $message->load('thread');
        });
    }
}
