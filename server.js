const startServer = async () => {
  const server = createServer(app);
  initializeSocket(server);

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });

  try {
    await connectDB();

    startBookingExpirationJob();
    startEventCompletionJob();
    startTicketCancellationRefundJob();
  } catch (error) {
    console.error("Database/startup job error:", error);
  }
};