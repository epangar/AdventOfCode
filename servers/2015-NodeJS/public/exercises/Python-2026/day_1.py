from operator import itemgetter
from functools import reduce
import os

class Day1:
    def __init__(self):
        self.input = [int(n) for n in open(os.path.join(os.path.dirname(os.path.realpath(__file__)), './inputs/1.txt'), 'r').read().split("\n")]
        self.cache = self.fill_cache(self.input)
        self.first = self.calculate_first(self.cache)
        self.second = self.calculate_second(self.cache)

    def calculate_first(self, cache):
        return reduce(lambda x,y:x*y,  list(map(lambda t:t[0],sorted(cache.items(), key= itemgetter(1), reverse=True)[:3])))
    
    def calculate_second(self, cache):
        return reduce(lambda x,y:x*y,  list(map(lambda t:t[0],sorted(cache.items(), key= itemgetter(1))[:3])))
    
    def fill_cache(self, arr_input):
        cache = {}

        for element in arr_input:
            if element in cache:
                cache[element] = cache[element]+1
            else:
                cache[element] = 1
        return cache

day1 = Day1() 
print(day1.first, day1.second)