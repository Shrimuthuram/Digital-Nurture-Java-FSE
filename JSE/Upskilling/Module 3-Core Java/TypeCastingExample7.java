public class TypeCastingExample7 
{
    public static void main(String[] args) 
    {
        double myDouble = 9.78;
        int myInt = (int) myDouble;

        System.out.println("Double value: " + myDouble);
        System.out.println("Converted to int: " + myInt);

        int anotherInt = 42;
        double convertedDouble = (double) anotherInt;

        System.out.println("Int value: " + anotherInt);
        System.out.println("Converted to double: " + convertedDouble);
    }
}
