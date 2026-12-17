import sys
import csv

reader = csv.DictReader(sys.stdin)

for row in reader:
    product = row["Product"]
    total_amount = row["Total_Amount"]

    print(f"{product}\t{total_amount}")