"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [name, setName] = useState("");

  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <h1 className={styles.title}>Hi there 👋</h1>
        <p className={styles.subtitle}>
          This tiny interactive greeting is powered by Next.js and deployed to Vercel.
        </p>
        <label className={styles.label}>
          Tell me your name:
          <input
            className={styles.input}
            placeholder="Ada Lovelace"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <p className={styles.greeting}>
          {name ? `Nice to meet you, ${name}!` : "Type your name to get a personal greeting."}
        </p>
      </section>
      <footer className={styles.footer}>
        Crafted autonomously — ready for Vercel.
      </footer>
    </main>
  );
}
