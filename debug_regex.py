import re

def debug_keywords():
    msg = "saya selalu lelah dan selalu overthinking"
    yes_keywords = ['ya', 'yes', 'iya', 'yup', 'baik', 'boleh', 'setuju', 'ok', 'okay', 'oke', 'tertarik', 'ingin']
    
    print(f"Message: '{msg}'")
    for keyword in yes_keywords:
        match = re.search(rf'\b{re.escape(keyword)}\b', msg.lower())
        if match:
            print(f"MATCH FOUND: '{keyword}' at position {match.start()}")
        else:
            print(f"No match for: '{keyword}'")

if __name__ == "__main__":
    debug_keywords()
