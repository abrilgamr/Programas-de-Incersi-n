arreglo = [10, 20, 30, 40, 50]
n = len(arreglo)

print("Arreglo inicial:", arreglo)

valor = int(input("Ingresa el valor a insertar: "))

while True:
    indice = int(input(f"Ingresa la posición (0 a {n}): "))
    if 0 <= indice <= n:
        break
    print("Posición inválida. Intenta de nuevo.")

arreglo.insert(indice, valor)

print("Arreglo actualizado:", arreglo)