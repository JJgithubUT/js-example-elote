# Ejemplo del Patrón Prototype

Este proyecto demuestra el uso del **patrón de diseño Prototype** en programación orientada a objetos.  
El patrón Prototype permite **crear nuevos objetos clonando instancias existentes**, en lugar de instanciarlos directamente.  
De esta forma se pueden generar copias con el mismo estado inicial, reduciendo la complejidad de creación y mejorando la flexibilidad.

---

## 📌 Objetivo
- Mostrar cómo implementar el patrón Prototype.
- Facilitar la creación de objetos mediante clonación.
- Evitar dependencias innecesarias de constructores complejos.

---

## 🛠️ Conceptos Clave
- **Prototype**: Define una interfaz para clonar objetos.
- **ConcretePrototype**: Implementa la operación de clonación.
- **Client**: Utiliza el prototipo para crear nuevos objetos sin conocer sus clases concretas.

---

## ✅ Beneficios del Patrón Prototype
- Simplifica la creación de objetos complejos.
- Permite añadir o eliminar prototipos en tiempo de ejecución.
- Reduce la dependencia de constructores específicos.
- Favorece la reutilización y flexibilidad.

---

## 📖 Referencias
- *Design Patterns: Elements of Reusable Object-Oriented Software* – Gamma, Helm, Johnson, Vlissides (GoF).