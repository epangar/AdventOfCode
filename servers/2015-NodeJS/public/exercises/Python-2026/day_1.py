import math, functools, os

class Day1:
    def __init__(self):
        self.input = [int(n) for n in open(os.path.join(os.path.dirname(os.path.realpath(__file__)), './inputs/1.txt'), 'r').read().split("\n")]
        self.cache = self.fill_cache(self.input)
        self.first = self.calculate_first(self.input)
        self.second = self.calculate_second(self.input)
    def calculate_first(self, arr_input):
        return 1
    def calculate_second(self, arr_input):
        #print(arr_input)
        return 2
    def fill_cache(self, arr_input):
        cache = {}

        for element in arr_input:
            if element in cache:
                cache[element] = cache[element]+1
            else:
                cache[element] = 1
        return cache

print(Day1().first, Day1().second)