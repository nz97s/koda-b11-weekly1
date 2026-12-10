# Fore Order CLI Program
*This is a simple command-line program build using javascript*
This project simulate Fore Coffee app system where users can browse menu by per category and add to cart then also can simulate paymnet then this program also have view transaction history

**Feature**
- Browse menu by Category
- Order menu by quantity
- Add multiple product in shopping cart
- Calculate bills
- Simulate paymnet transaction
- View older transaction history
 

## FLowchart

```mermaid
flowchart TD
    A([START]) --> B["Welcome to Fore Coffee - MAIN MENU"]
    B --> C[/Select an option/]
    C --> D{User Selection}

    D -->|1| E["===== CATEGORY MENU ====="]
    E --> F[/Choose Category Menu/]
    F --> G{Valid Category?}
    G -->|True| I["Display Product Name and Price"]
    G -->|False| H["Please Input a valid number"]
    H --> B

    I --> J[/Choose your menu/]
    J --> K{Valid Product?}
    K -->|True| L[/How many do you want to order/]
    K -->|False| H

    L --> M{Valid Quantity?}
    M -->|True| N["Add Product to Shopping Cart"]
    M -->|False| H

    N --> O{Need other menu?}
    O -->|True| E
    O -->|False| P["Return to Main Menu"]

    D -->|2| Q["Your Shopping Cart"]
    Q --> R{Cart Empty?}
    R -->|True| S["You dont have any bills at the moment"]
    S --> P
    R -->|False| T["Display Product Name Price and Quantity"]
    T --> U["Calculate Total Bills"]
    U --> V["Display Your bills"]
    V --> W[/Do you want to pay your bills? y n/]
    W --> X{Payment?}

    X -->|True| Y["Save Transaction to History"]
    Y --> Z["Clear Shopping Cart"]
    Z --> AA["Your bills successfully paid"]
    AA --> P
    X -->|False| P

    D -->|3| AB{History Empty?}
    AB -->|True| AC["You dont have any transaction before"]
    AB -->|False| AD["Display Transaction Date"]
    AD --> AE["Display Purchased Items and Quantities"]
    AE --> AF["Display Your total bills"]
    AC --> P
    AF --> P

    D -->|4| AG["Thank You Using Our Fore Apps. Goodbye"]
    AG --> AH([END])

    D -->|Invalid Option| AI["Invalid option. Please try again"]
    AI --> B

    P --> AJ[/Press Enter to continue/]
    AJ --> B
```
