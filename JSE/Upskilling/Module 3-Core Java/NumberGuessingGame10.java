import java.util.Scanner;
import java.util.Random;

public class NumberGuessingGame10 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Random random = new Random();

        int targetNumber = random.nextInt(100) + 1;
        int guess = 0;

        System.out.println("Guess the number between 1 and 100:");

        while (guess != targetNumber) {
            guess = scanner.nextInt();

            if (guess < targetNumber) {
                System.out.println("Too low, try again.");
            } else if (guess > targetNumber) {
                System.out.println("Too high, try again.");
            } else {
                System.out.println("Congratulations! You guessed the number.");
            }
        }

        scanner.close();
    }
}
