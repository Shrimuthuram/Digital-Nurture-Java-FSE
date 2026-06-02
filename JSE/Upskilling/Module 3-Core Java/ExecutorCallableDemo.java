import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

public class ExecutorCallableDemo {
    public static void main(String[] args) {
        // Create a fixed thread pool with 5 threads
        ExecutorService executor = Executors.newFixedThreadPool(5);

        // Prepare a list of Callable tasks
        List<Callable<Integer>> tasks = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            int num = i;
            tasks.add(() -> {
                System.out.println("Calculating square of " + num + " in " + Thread.currentThread().getName());
                return num * num;
            });
        }

        try {
            // Submit tasks and collect Futures
            List<Future<Integer>> futures = new ArrayList<>();
            for (Callable<Integer> task : tasks) {
                futures.add(executor.submit(task));
            }

            // Retrieve results
            System.out.println("\nResults:");
            for (Future<Integer> future : futures) {
                System.out.println("Result: " + future.get());
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            executor.shutdown();
        }
    }
}
