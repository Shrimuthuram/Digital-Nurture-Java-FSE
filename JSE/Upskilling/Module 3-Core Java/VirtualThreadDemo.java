public class VirtualThreadDemo {
    public static void main(String[] args) {
        int threadCount = 100_000;

        // Virtual Threads
        long startVirtual = System.currentTimeMillis();
        for (int i = 0; i < threadCount; i++) {
            Thread.startVirtualThread(() -> {
                System.out.println("Hello from virtual thread " + Thread.currentThread());
            });
        }
        long endVirtual = System.currentTimeMillis();
        System.out.println("Virtual threads launched in: " + (endVirtual - startVirtual) + " ms");

        // Platform (traditional) Threads
        long startPlatform = System.currentTimeMillis();
        for (int i = 0; i < threadCount; i++) {
            new Thread(() -> {
                System.out.println("Hello from platform thread " + Thread.currentThread());
            }).start();
        }
        long endPlatform = System.currentTimeMillis();
        System.out.println("Platform threads launched in: " + (endPlatform - startPlatform) + " ms");
    }
}
