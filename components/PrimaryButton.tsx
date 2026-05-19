type PrimaryButtonProps = {
  text: string;
};

export default function PrimaryButton({
  text,
}: PrimaryButtonProps) {
  return (
    <button
      style={{
        backgroundColor: "#111827",
        color: "white",
        padding: "14px 24px",
        borderRadius: "10px",
        border: "none",
        fontSize: "16px",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      {text}
    </button>
  );
}