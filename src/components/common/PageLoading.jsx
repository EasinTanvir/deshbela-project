import Container from "@/components/common/Container";

export default function PageLoading() {
  return (
    <Container className="mt-10">
      <p role="status" className="border-y border-line py-10 text-center text-muted">
        Loading...
      </p>
    </Container>
  );
}
