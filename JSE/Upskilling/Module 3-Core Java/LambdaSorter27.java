import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LambdaSorter27 {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>();
        words.add("Banana");
        words.add("Apple");
        words.add("Mango");
        words.add("Cherry");
        words.add("Orange");

        /
        Collections.sort(words, (a, b) -> a.compareToIgnoreCase(b));

        System.out.println("Sorted List of Fruits:");
        words.forEach(item -> System.out.println(item));
    }
}
