package JAVA;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Scanner;

public class Inserción {
    public static void main(String[] args) {
        ArrayList<Integer> lista = new ArrayList<>(Arrays.asList(10, 20, 30, 40, 50));
        int n = lista.size();

        Scanner sc = new Scanner(System.in);

        System.out.println("Arreglo inicial: " + lista);

        System.out.print("Ingresa el valor a insertar: ");
        int valor = sc.nextInt();

        int indice;
        do {
            System.out.print("Ingresa la posición (0 a " + n + "): ");
            indice = sc.nextInt();
            if (indice < 0 || indice > n) {
                System.out.println("Posición inválida. Intenta de nuevo.");
            }
        } while (indice < 0 || indice > n);

        lista.add(indice, valor);

        System.out.println("Arreglo actualizado: " + lista);

        // 🔹 cerrar el scanner
        sc.close();
    }
}


    
