import math, functools, os

class Day3:
    def __init__(self):
        self.input = [n for n in open(os.path.join(os.path.dirname(os.path.realpath(__file__)), './inputs/3.txt'), 'r').read().split("\n")]
        self.first = 1#self.calculate_first(self.input)
        self.second = 2#self.calculate_second(self.input)
    def calculate_first(self, arr_input):
        # print(arr_input)
        pass
day3 = Day3() 
print(day3.input, day3.first, day3.second)