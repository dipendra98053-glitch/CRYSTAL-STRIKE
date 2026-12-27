#include "Game/CrystalStrikeGameMode.h"
#include "Player/CrystalStrikeCharacter.h"

ACrystalStrikeGameMode::ACrystalStrikeGameMode()
{
    DefaultPawnClass = ACrystalStrikeCharacter::StaticClass();
}