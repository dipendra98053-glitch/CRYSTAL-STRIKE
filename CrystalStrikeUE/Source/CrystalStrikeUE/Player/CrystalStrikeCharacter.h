#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "CrystalStrikeCharacter.generated.h"

class USpringArmComponent;
class UCameraComponent;

UCLASS()
class CRYSTALSTRIKEUE_API ACrystalStrikeCharacter : public ACharacter
{
    GENERATED_BODY()

public:
    ACrystalStrikeCharacter();

    UFUNCTION(BlueprintPure, Category = "Player|Status")
    float GetHealth() const { return Health; }

    UFUNCTION(BlueprintPure, Category = "Player|Status")
    bool IsAlive() const { return Health > 0.0f; }

    UFUNCTION(BlueprintCallable, Category = "Player|Status")
    void ApplyGameDamage(float Amount);

protected:
    virtual void BeginPlay() override;
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;
    virtual void GetLifetimeReplicatedProps(TArray<FLifetimeProperty>& OutLifetimeProps) const override;

    void MoveForward(float Value);
    void MoveRight(float Value);
    void StartSprint();
    void StopSprint();

    UFUNCTION()
    void OnRep_Health();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Camera")
    TObjectPtr<USpringArmComponent> CameraBoom;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Camera")
    TObjectPtr<UCameraComponent> FollowCamera;

    UPROPERTY(EditDefaultsOnly, ReplicatedUsing = OnRep_Health, BlueprintReadOnly, Category = "Player|Status")
    float Health = 100.0f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Player|Movement")
    float WalkSpeed = 420.0f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Player|Movement")
    float SprintSpeed = 650.0f;
};