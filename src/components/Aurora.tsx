export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="aurora-blob left-1/2 top-[-10%] h-[50vw] w-[50vw] max-h-[620px] max-w-[620px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(189,182,166,0.14) 0%, rgba(189,182,166,0.04) 45%, transparent 70%)",
          animation: "auroraDrift 36s ease-in-out infinite",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}
