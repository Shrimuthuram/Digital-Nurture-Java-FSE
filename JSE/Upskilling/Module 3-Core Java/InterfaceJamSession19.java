interface Playable {
    void play();
}

class Guitar implements Playable {
    public void play() {
        System.out.println("Strumming the Guitar 🎸");
    }
}

class Piano implements Playable {
    public void play() {
        System.out.println("Playing the Piano 🎹");
    }
}

public class InterfaceJamSession19 {
    public static void main(String[] args) {
        Playable myGuitar = new Guitar();
        Playable myPiano = new Piano();

        myGuitar.play();
        myPiano.play();
    }
}
