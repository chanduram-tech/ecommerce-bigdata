import sys

current_category = None
current_total = 0.0

for line in sys.stdin:
    line = line.strip()

    if not line:
        continue

    category, amount = line.split("\t", 1)

    try:
        amount = float(amount)
    except ValueError:
        continue

    if current_category == category:
        current_total += amount
    else:
        if current_category is not None:
            print(f"{current_category}\t{current_total:.2f}")

        current_category = category
        current_total = amount

# Output the final category
if current_category is not None:
    print(f"{current_category}\t{current_total:.2f}")