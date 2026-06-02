import java.util.Scanner;

public class RecursiveFibonacci13 {
    public static int fibonacci(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter a positive integer: ");
        int n = scanner.nextInt();

        int result = fibonacci(n);

        System.out.println("Fibonacci number at position " + n + " is: " + result);

        scanner.close();
    }
}
