"""
Improv scenarios for the Improv Battle game
"""

IMPROV_SCENARIOS = [
    {
        "id": 1,
        "scenario": "You are a time-travelling tour guide explaining modern smartphones to someone from the 1800s.",
        "difficulty": "medium"
    },
    {
        "id": 2,
        "scenario": "You are a restaurant waiter who must calmly tell a customer that their order has escaped the kitchen.",
        "difficulty": "medium"
    },
    {
        "id": 3,
        "scenario": "You are a customer trying to return an obviously cursed object to a very skeptical shop owner.",
        "difficulty": "medium"
    },
    {
        "id": 4,
        "scenario": "You are a barista who has to tell a customer that their latte is actually a portal to another dimension.",
        "difficulty": "easy"
    },
    {
        "id": 5,
        "scenario": "You are a tech support agent helping someone who thinks their computer is haunted.",
        "difficulty": "easy"
    },
    {
        "id": 6,
        "scenario": "You are a museum tour guide who just realized all the dinosaur bones have come to life.",
        "difficulty": "hard"
    },
    {
        "id": 7,
        "scenario": "You are a real estate agent trying to sell a house that is clearly alive and doesn't want to be sold.",
        "difficulty": "hard"
    },
    {
        "id": 8,
        "scenario": "You are a librarian who must explain to a patron that their overdue book has become sentient and refuses to return.",
        "difficulty": "medium"
    },
    {
        "id": 9,
        "scenario": "You are a flight attendant announcing that the plane has accidentally traveled back in time.",
        "difficulty": "medium"
    },
    {
        "id": 10,
        "scenario": "You are a pet store employee explaining to a customer that the goldfish they bought yesterday is now running for mayor.",
        "difficulty": "hard"
    },
]


def get_random_scenarios(count: int = 3):
    """Get random scenarios for a game session"""
    import random
    return random.sample(IMPROV_SCENARIOS, min(count, len(IMPROV_SCENARIOS)))


def get_scenario_by_id(scenario_id: int):
    """Get a specific scenario by ID"""
    for scenario in IMPROV_SCENARIOS:
        if scenario["id"] == scenario_id:
            return scenario
    return None
