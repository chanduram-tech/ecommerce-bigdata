import sys
import csv

reader = csv.DictReader(sys.stdin)

for row in reader:
    category = row["Category"]
    total_amount = row["Total_Amount"]

    print(f"{category}\t{total_amount}")