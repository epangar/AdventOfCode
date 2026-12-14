import math, functools, os

class Day2:
    def __init__(self):
        self.input = [char for char in open(os.path.join(os.path.dirname(os.path.realpath(__file__)), './inputs/2.txt'), 'r').read().split("\n")]
        self.first = 1#self.calculate_first(self.input)
        self.second = 2#self.calculate_second(self.input)
    def calculate_first(self, arr_input):
        pass
        # print(arr_input)
print(Day2().first, Day2().second)