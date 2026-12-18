"use client";

import { useActionState } from "react";
import { z } from "zod";
import "../style/newsletter.scss";

const newsletterSchema = z.object({
    name: z.string()
        .min(1, "Indtast dit navn")
        .max(50, "Navnet må maks være 50 tegn")
        .trim(),

    email: z.string()
        .email("Indtast en gyldig emailadresse")
        .trim(),
});

const initialState = {
    message: "",
    errors: {},
};

async function reducerAction(previousState, formData) {
    const formValues = {
        name: formData.get("name"),
        email: formData.get("email"),
    };

    const validation = newsletterSchema.safeParse(formValues);

    if (!validation.success) {
        return {
            message: "",
            errors: validation.error.flatten().fieldErrors,
        };
    }

    return {
        message: "Validering gennemført!",
        errors: {},
    };
}

export default function Newsletter() {

    const [state, dispatchAction, isPending] =
        useActionState(reducerAction, initialState);

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:4000/api/v1/subscribers",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                    }),
                }
            );

            const data = await response.json();

            console.log(data);

        } catch (error) {
            console.error("Fejl ved tilmelding:", error);
        }
    }

    return (
        <section className="newsletter">
            <div className="newsletter-text">
                <h2>Tilmeld dig vores nyhedsbrev</h2>
                <p>
                    Få inspiration og nyheder om dyrevelfærd
                </p>
                <p>
                    og vores arbejde, direkte i din indbakke.
                </p>
            </div>

            {state.message && (
                <p role="status">{state.message}</p>
            )}

            <form className="newsletter-form" action={dispatchAction}>
                <div className="form-field">
                    <input
                        type="text"
                        name="name"
                        placeholder="Navn"
                        aria-label="Navn"
                    />

                    {state.errors?.name && (
                        <p className="form-error">{state.errors.name[0]}</p>
                    )}
                </div>

                <div className="form-field">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        aria-label="Email"
                    />

                    {state.errors?.email && (
                        <p className="form-error">{state.errors.email[0]}</p>
                    )}
                </div>

                <button type="submit">
                    Tilmeld
                </button>
            </form>
        </section>
    );
}
