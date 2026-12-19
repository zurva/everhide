"""Check the minimum-order rule in the website's product data."""
import re
import unittest
from pathlib import Path


class WorkingGlovesMinimumOrderTests(unittest.TestCase):
    def test_all_working_gloves_require_100_pairs(self):
        source = (Path(__file__).resolve().parents[1] / "src/pages/ProductDetailPage.tsx").read_text()
        entries = re.split(r'\n  "\d+": \{', source)[1:]
        working_gloves = [entry for entry in entries if 'category: "Working Gloves"' in entry]
        self.assertGreaterEqual(len(working_gloves), 2)
        for entry in working_gloves:
            code = re.search(r'productCode: "([^"]+)"', entry).group(1)
            with self.subTest(product=code):
                minimum_order = re.search(r'moq: "([^"]+)"', entry)
                self.assertIsNotNone(minimum_order)
                self.assertEqual(minimum_order.group(1), "100 pairs")


if __name__ == "__main__":
    unittest.main()