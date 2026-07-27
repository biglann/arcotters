"use client";

import { FormEvent, useState } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

type SubmitState = "idle" | "submitting" | "success" | "error";

const SUCCESS_MESSAGE =
  "🦦 You're on the riverbank! Your whitelist application has been received.";

const ERROR_MESSAGE =
  "Something went wrong. Please try again.";

export default function Whitelist() {
  const [xUsername, setXUsername] = useState("");
  const [discordUsername, setDiscordUsername] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  const [submitState, setSubmitState] =
    useState<SubmitState>("idle");

  const isSubmitting = submitState === "submitting";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (
      !xUsername.trim() ||
      !discordUsername.trim() ||
      !walletAddress.trim()
    ) {
      return;
    }

    setSubmitState("submitting");

    try {
      const { error } = await supabase
        .from("whitelist")
        .insert([
          {
            x_username: xUsername,
            discord: discordUsername,
            wallet: walletAddress,
          },
        ]);

      if (error) throw error;

      setXUsername("");
      setDiscordUsername("");
      setWalletAddress("");

      setSubmitState("success");
    } catch (err) {
      console.error(err);
      setSubmitState("error");
    }
  }

  return (
  <section id="whitelist" className="py-28 sm:py-36">
    <Container>
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">

        <div>
          <SectionTitle
            eyebrow="Whitelist"
            title="Join the Riverbank"
            description="Complete the steps below, then submit your application to secure your place among the first ArcOtters."
          />

          <Card notch={false} hover={false} className="mt-8 border border-amber/20 bg-sand/5">
            <h3 className="text-xl font-bold text-white">
              Before You Apply
            </h3>

            <ul className="mt-6 space-y-4 text-sand/80">

              <li className="flex items-center gap-3">
              

                <span>
                  Follow{" "}
                  <a
                    href="https://x.com/OttersOnArc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-amber hover:text-white transition-colors"
                  >
                    @OttersOnArc ↗
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-3">
                
                <span>Like & Repost our pinned post</span>
              </li>

              <li className="flex items-center gap-3">
                
                <span>Tag 2 friends in the comments</span>
              </li>

              <li className="flex items-center gap-3">
                
                <span>Complete the whitelist application</span>
              </li>

            </ul>

            <div className="mt-6 rounded-xl border border-amber/20 bg-amber/10 p-4">
              <p className="text-sm text-amber">
                Engagement may be verified before the final whitelist is announced.
              </p>
            </div>
          </Card>
        </div>

        <Card notch hover={false} className="w-full">
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <Input
              label="X Username"
              placeholder="@yourhandle"
              value={xUsername}
              onChange={(e) => setXUsername(e.target.value)}
              disabled={isSubmitting}
            />

            <Input
              label="Discord Username"
              placeholder="yourname"
              value={discordUsername}
              onChange={(e) =>
                setDiscordUsername(e.target.value)
              }
              disabled={isSubmitting}
            />

            <Input
              label="Wallet Address"
              placeholder="Your Arc wallet address"
              className="font-mono"
              value={walletAddress}
              onChange={(e) =>
                setWalletAddress(e.target.value)
              }
              disabled={isSubmitting}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Application"}
            </Button>

            {submitState === "success" && (
              <p className="text-center text-sm font-medium text-green-400">
                {SUCCESS_MESSAGE}
              </p>
            )}

            {submitState === "error" && (
              <p className="text-center text-sm font-medium text-red-400">
                {ERROR_MESSAGE}
              </p>
            )}

            <p className="text-center text-xs text-sand/40">
              No wallet connection required. Whitelist spots are limited.
            </p>

          </form>
        </Card>

            </div>
    </Container>
  </section>
  );
}