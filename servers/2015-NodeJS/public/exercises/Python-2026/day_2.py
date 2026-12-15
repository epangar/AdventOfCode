import math, functools, os

class Day2:
    def __init__(self):
        self.input = open(os.path.join(os.path.dirname(os.path.realpath(__file__)), './inputs/2.txt'), 'r').read()
        self.pattern = 'roygbv'
        self.cache = { "r": 0, "o": 1, "y": 2, "g": 3, "b": 4, "v": 5 };
        self.first = self.calculate_first(self.input, self.cache, self.pattern)
        self.second = 2#self.calculate_second(self.input)
    
    def calculate_first(self, str_input, cache, pattern):
        color_to_index = {c: i for i, c in enumerate(pattern)}
        total_steps = 0
        current_color_index = color_to_index['r']

        for target_color in str_input:
            target_color_index = color_to_index[target_color]
            steps_to_move = (target_color_index - current_color_index) % len(pattern)
            if steps_to_move == 0:
                steps_to_move = len(pattern)
            total_steps += steps_to_move
            current_color_index = target_color_index

        return total_steps


    def fill_cache(self, pattern):
        cache = {}

        for i in range(0, len(pattern)):
            cache[pattern[i]] = i

        return cache

day2 = Day2() 
print(day2.first, day2.second)