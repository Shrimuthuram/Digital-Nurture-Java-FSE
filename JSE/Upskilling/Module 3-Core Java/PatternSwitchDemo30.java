public class PatternSwitchDemo30 {
    public static void main(String[] args) {
        testObject(42);
        testObject("Hello, Java 21!");
        testObject(3.14);
        testObject(true);
        testObject(new Object());
    }

    static void testObject(Object obj) {
        
        switch (obj) {
            case Integer i -> System.out.println("It's an Integer with value: " + i);
            case String s -> System.out.println("It's a String saying: \"" + s + "\"");
            case Double d -> System.out.println("It's a Double with value: " + d);
            case Boolean b -> System.out.println("It's a Boolean: " + b);
            case null -> System.out.println("It's null!");
            default -> System.out.println("Unknown type: " + obj.getClass().getSimpleName());
        }
    }
}
