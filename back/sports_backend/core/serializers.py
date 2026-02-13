from rest_framework import serializers
from .models import *

class LeagueSerializer(serializers.ModelSerializer):
    class Meta:
        model = League
        fields = '__all__'


class DivisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Division
        fields = '__all__'


class ClubSerializer(serializers.ModelSerializer):
    league = LeagueSerializer(read_only=True)
    division = DivisionSerializer(read_only=True)

    class Meta:
        model = Club
        fields = '__all__'


class PlayerSerializer(serializers.ModelSerializer):
    club = ClubSerializer(read_only=True)

    class Meta:
        model = Player
        fields = '__all__'


class TournamentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tournament
        fields = '__all__'


class RefereeSerializer(serializers.ModelSerializer):
    league = LeagueSerializer(read_only=True)
    tournaments = TournamentSerializer(many=True, read_only=True)

    class Meta:
        model = Referee
        fields = '__all__'


class NationalTeamSerializer(serializers.ModelSerializer):
    players = PlayerSerializer(many=True, read_only=True)

    class Meta:
        model = NationalTeam
        fields = '__all__'


class NewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = News
        fields = '__all__'
class PuzzleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Puzzle
        fields = '__all__'




class HomeSerializer(serializers.Serializer):
    players = PlayerSerializer(many=True)
    news = NewsSerializer(many=True)
    tournaments = TournamentSerializer(many=True)
    leagues = LeagueSerializer(many=True)
    puzzle = PuzzleSerializer()
