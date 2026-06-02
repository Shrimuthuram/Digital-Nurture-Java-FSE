public class Hello1 {
    public int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        Hello1 h = new Hello1();
        System.out.println("Square of 5: " + h.square(5));
    }
}
