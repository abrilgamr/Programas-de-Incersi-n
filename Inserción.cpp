#include <iostream>
using namespace std;

int main() {
    const int CAP = 5;
    int arr[CAP] = {10, 20, 30, 40, 50};

    cout << "Arreglo inicial: ";
    for (int i = 0; i < CAP; ++i) cout << arr[i] << (i+1<CAP ? ' ' : '\n');

    cout << "Capacidad fija = " << CAP << ". Posiciones validas: 0 a " << (CAP - 1) << "\n";

    int valor;
    cout << "Ingresa el valor a insertar (entero): ";
    while (!(cin >> valor)) {
        cin.clear();
        cin.ignore(10000, '\n');
        cout << "Entrada invalida. Ingresa un entero: ";
    }

    int pos;
    while (true) {
        cout << "Ingresa la posicion (0 a " << (CAP - 1) << "): ";
        if (cin >> pos && pos >= 0 && pos <= CAP - 1) break;
        cin.clear();
        cin.ignore(10000, '\n');
        cout << "Posicion invalida. Intenta de nuevo.\n";
    }

    // Insercion por desplazamiento a la derecha (manteniendo tamaño CAP)
    for (int i = CAP - 1; i > pos; --i) {
        arr[i] = arr[i - 1];
    }
    arr[pos] = valor;

    cout << "Arreglo actualizado: ";
    for (int i = 0; i < CAP; ++i) cout << arr[i] << (i+1<CAP ? ' ' : '\n');

    return 0;
}
