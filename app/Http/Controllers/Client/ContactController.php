<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactRequest;
use App\Mail\PortfolioContact;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ContactController extends Controller
{
    /**
     * Envoie le message de contact au propriétaire du portfolio.
     */
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $owner = User::query()->value('email');

        if (! $owner) {
            return back()->withErrors([
                'email' => 'Le formulaire de contact est temporairement indisponible.',
            ]);
        }

        Mail::to($owner)->send(new PortfolioContact($request->validated()));

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Merci ! Votre message a bien été envoyé.',
        ]);

        return back();
    }
}
