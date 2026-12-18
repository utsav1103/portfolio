export function Symbols() {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", width: 0, height: 0 }}
    >
      <symbol id="mark" viewBox="0 0 56 36">
        <path
          fill="currentColor"
          stroke="none"
          d="M0 3h8v17a7 7 0 0 0 14 0V3h8v17a15 15 0 0 1-30 0Z"
        />
        <path
          stroke="none"
          fill="var(--accent)"
          d="M21 3h9l8 21L46 3h9L42 34h-8Z"
        />
      </symbol>
      <symbol id="github" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.09 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.11-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.39-5.27 5.68.42.36.79 1.07.79 2.16v3.12c0 .31.2.68.8.56A11.5 11.5 0 0 0 12 .7Z"
        />
      </symbol>
      <symbol id="linkedin" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM5 9v10h3V9Zm1.5-5a1.76 1.76 0 1 0 0 3.52A1.76 1.76 0 0 0 6.5 4ZM10 9v10h3v-5.1c0-1.6.78-2.43 1.99-2.43 1.28 0 1.61 1 1.61 2.43V19h3v-5.8c0-3.01-1.19-4.5-3.65-4.5A3.48 3.48 0 0 0 13 10.24V9Z"
          fillRule="evenodd"
        />
      </symbol>
      <symbol id="x" viewBox="0 0 24 24">
        <path d="M3 3h5l13 18h-5ZM21 3l-7.5 8.2M3 21l7.6-8.4" />
      </symbol>
    </svg>
  );
}
export function Icon({ name }: { name: "mark" | "github" | "linkedin" | "x" }) {
  return (
    <svg aria-hidden="true">
      <use href={"#" + name} />
    </svg>
  );
}
export function Logo() {
  return (
    <a href="#home" aria-label="Utsav Vaghela home" className="logo">
      <Icon name="mark" />
    </a>
  );
}
