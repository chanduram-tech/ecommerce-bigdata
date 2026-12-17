import sys

current_product = None
current_total = 0.0

for line in sys.stdin:
    line = line.strip()

    if not line:
        continue

    product, amount = line.split("\t", 1)

    try:
        amount = float(amount)
    except ValueError:
        continue

    if current_product == product:
        current_total += amount
    else:
        if current_product is not None:
            print(f"{current_product}\t{current_total:.2f}")

        current_product = product
        current_total = amount

# Output the final product
if current_product is not None:
    print(f"{current_product}\t{current_total:.2f}")