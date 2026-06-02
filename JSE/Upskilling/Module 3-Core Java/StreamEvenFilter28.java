import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamEvenFilter28{
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(3, 8, 12, 5, 7, 20, 33, 42);

        // Using Stream API to filter even numbers
        List<Integer> evenNumbers = numbers.stream().filter(num -> num % 2 == 0).collect(Collectors.toList());

        System.out.println("Even numbers from the list:");
        evenNumbers.forEach(System.out::println);
    }
}
