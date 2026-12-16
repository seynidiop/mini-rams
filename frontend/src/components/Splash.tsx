export default function Splash({ message }: { message: string }) {
  return (
    <div className="splash" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}