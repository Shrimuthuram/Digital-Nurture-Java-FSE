class MessagePrinter extends Thread {
    private String message;

    public MessagePrinter(String message) {
        this.message = message;
    }

    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(message + " - iteration " + i);
            try {
                Thread.sleep(500); // pause for half a second
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted.");
            }
        }
    }
}

public class ThreadShowcase26 {
    public static void main(String[] args) {
        MessagePrinter threadOne = new MessagePrinter("Thread One says hello");
        MessagePrinter threadTwo = new MessagePrinter("Thread Two greets you");

        threadOne.start();
        threadTwo.start();
    }
}
