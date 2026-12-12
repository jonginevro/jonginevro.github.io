"use client"

import { useState, useTransition } from "react"

const FORMSPREE_URL = "https://formspree.io/f/xqaewgkv"

const inputClass =
  "w-full bg-transparent border border-black/[0.08] dark:border-white/[0.08] rounded px-3 py-2.5 text-sm text-neutral-600 dark:text-neutral-400 placeholder:text-neutral-400 dark:placeholder:text-neutral-700 focus:outline-none focus:border-red-500/30 focus:text-neutral-900 dark:focus:text-white transition-colors duration-150"

const labelClass = "text-[10px] tracking-[0.16em] uppercase text-neutral-300 dark:text-neutral-700 block mb-2"

export function ContactForm({ twoColumn = false }: { twoColumn?: boolean }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [pending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    startTransition(async () => {
      try {
        const res = await fetch(FORMSPREE_URL, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        })
        if (res.ok) {
          setStatus("success")
          form.reset()
        } else {
          setStatus("error")
        }
      } catch {
        setStatus("error")
      }
    })
  }

  const nameAndEmail = (
    <>
      <div>
        <label className={labelClass}>Name</label>
        <input name="name" type="text" required placeholder="Your name" className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Email</label>
        <input name="email" type="email" required placeholder="your@email.com" className={inputClass} />
      </div>
    </>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {twoColumn ? <div className="grid grid-cols-2 gap-4">{nameAndEmail}</div> : nameAndEmail}
      <div>
        <label className={labelClass}>Message</label>
        <textarea name="message" required rows={9} placeholder="What's on your mind?" className={`${inputClass} resize-none`} />
      </div>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending || status === "success"}
          className="px-4 py-2 text-xs tracking-[0.12em] uppercase border border-black/[0.08] dark:border-white/[0.08] text-neutral-500 rounded hover:text-neutral-900 dark:hover:text-white hover:border-red-500/40 hover:bg-red-500/[0.07] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {pending ? "Sending…" : "Send"}
        </button>
        {status === "success" && (
          <p className="text-xs text-neutral-500">Message sent. I&apos;ll get back to you soon.</p>
        )}
        {status === "error" && (
          <p className="text-xs text-red-500/70">Something went wrong. Please try again.</p>
        )}
      </div>
    </form>
  )
}
