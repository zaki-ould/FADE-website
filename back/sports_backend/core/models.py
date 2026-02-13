from django.db import models

# -------------------
# League
# -------------------
class League(models.Model):
    libelle = models.CharField(max_length=100)
    libelle_ar = models.CharField(max_length=100, blank=True, null=True)
    logo = models.ImageField(upload_to='leagues/', blank=True, null=True)
    date_creation = models.DateField()
    location = models.CharField(max_length=100,null=True, blank=True)

    def __str__(self):
        return self.libelle


# -------------------
# Division
# -------------------
class Division(models.Model):
    name = models.CharField(max_length=50)          # 1ère Division, 2ème Division
    name_ar = models.CharField(max_length=50, blank=True, null=True)
    level = models.PositiveIntegerField()           # 1 or 2

    def __str__(self):
        return self.name


# -------------------
# Club
# -------------------
class Club(models.Model):
    libelle = models.CharField(max_length=100)
    libelle_ar = models.CharField(max_length=100, blank=True, null=True)
    abbreviation = models.CharField(max_length=10)
    logo = models.ImageField(upload_to='clubs/', blank=True, null=True)
    date_creation = models.DateField()
    location = models.CharField(max_length=100)

    league = models.ForeignKey(
        League, related_name='clubs', on_delete=models.CASCADE
    )

    division = models.ForeignKey(
        Division, related_name='clubs', on_delete=models.SET_NULL, null=True
    )

    def __str__(self):
        return self.libelle


# -------------------
# Player (Joueur)
# -------------------
class Player(models.Model):
    SEX_CHOICES = [
        ('M', 'Male'),
        ('F', 'Female'),
    ]

    TITLES = [
        ('GM', 'Grand Master'),
        ('IM', 'International Master'),
        ('FM', 'FIDE Master'),
        ('CM', 'Candidate Master'),
        ('WGM', 'Women Grand Master'),
        ('WIM', 'Women International Master'),
        ('WFM', 'Women FIDE Master'),
        ('WCM', 'Women Candidate Master'),
    ]

    photo = models.ImageField(upload_to='players/', blank=True, null=True)

    nom = models.CharField(max_length=50)
    nom_ar = models.CharField(max_length=50, blank=True, null=True)

    prenom = models.CharField(max_length=50)
    prenom_ar = models.CharField(max_length=50, blank=True, null=True)

    date_naissance = models.DateField()
    sex = models.CharField(max_length=1, choices=SEX_CHOICES ,null=True, blank=True)

    club = models.ForeignKey(
        Club, related_name='players', on_delete=models.CASCADE
    )

    title = models.CharField(max_length=5, choices=TITLES)

    def __str__(self):
        return f"{self.nom} {self.prenom}"


# -------------------
# Tournament
# -------------------
class Tournament(models.Model):
    nom = models.CharField(max_length=150)
    nom_ar = models.CharField(max_length=150, blank=True, null=True)
    description = models.TextField()
    date_debut = models.DateField()
    date_fin = models.DateField()
    location = models.CharField(max_length=100)
    pdf_file = models.FileField(upload_to='tournaments/pdfs/', blank=True, null=True)

    def __str__(self):
        return self.nom


# -------------------
# Referee (Arbitre)
# -------------------
class Referee(models.Model):
    GRADES = [
        ('NA', 'National'),
        ('FA', 'FIDE Arbiter'),
        ('IA', 'International Arbiter'),
    ]

    photo = models.ImageField(upload_to='arbitres/', blank=True, null=True)

    nom = models.CharField(max_length=50)
    nom_ar = models.CharField(max_length=50, blank=True, null=True)

    prenom = models.CharField(max_length=50)
    prenom_ar = models.CharField(max_length=50, blank=True, null=True)

    date_naissance = models.DateField()

    phone_number = models.CharField(max_length=20, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)

    league = models.ForeignKey(
        League, related_name='arbitres', on_delete=models.SET_NULL, null=True
    )

    grade = models.CharField(max_length=2, choices=GRADES)

    tournaments = models.ManyToManyField(
        Tournament, related_name='referees', blank=True
    )

    def __str__(self):
        return f"{self.nom} {self.prenom}"


# -------------------
# National Team (Senior / Junior)
# -------------------
class NationalTeam(models.Model):
    TEAM_TYPES = [
        ('SENIOR', 'Senior'),
        ('JUNIOR', 'Junior'),
    ]

    name = models.CharField(max_length=100)
    name_ar = models.CharField(max_length=100, blank=True, null=True)

    team_type = models.CharField(max_length=10, choices=TEAM_TYPES)

    players = models.ManyToManyField(
        Player, related_name='national_teams', blank=True
    )

    def __str__(self):
        return f"{self.name} - {self.team_type}"


# -------------------
# News
# -------------------
class News(models.Model):
    photo = models.ImageField(upload_to='news/', blank=True, null=True)
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"News {self.id}"


# -------------------
# Chess Puzzle
# -------------------
class Puzzle(models.Model):
    DIFFICULTY_CHOICES = [
        ('EASY', 'Facile'),
        ('MEDIUM', 'Intermédiaire'),
        ('HARD', 'Difficile'),
    ]

    title = models.CharField(max_length=150, blank=True, null=True)
    description = models.TextField( blank=True, null=True)
    image = models.ImageField(upload_to='puzzles/', blank=True, null=True)
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, blank=True, null=True)

    solution = models.CharField(max_length=255, blank=True, null=True)
    explanation = models.TextField( blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    is_daily = models.BooleanField(default=False, blank=True, null=True)  # mark puzzle of the day

    def __str__(self):
        return self.title
