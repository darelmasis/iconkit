import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PIconLight,
  PIconRegular,
  PIconThin,
  PadelIconDefault,
  PadelIconLight,
  PadelIconRegular,
  PadelIconThin,
  PadelBallIconDefault,
  PadelBallIconLight,
  PadelBallIconRegular,
  PadelBallIconThin,
  PageIconLight,
  PageIconRegular,
  PageIconThin,
  PagerIconDefault,
  PagerIconLight,
  PagerIconRegular,
  PagerIconThin,
  PaintBrushIconDefault,
  PaintBrushIconLight,
  PaintBrushIconRegular,
  PaintBrushIconThin,
  PaintBrushAltIconDefault,
  PaintBrushAltIconLight,
  PaintBrushAltIconRegular,
  PaintBrushAltIconThin,
  PaintRollerIconDefault,
  PaintRollerIconLight,
  PaintRollerIconRegular,
  PaintRollerIconThin,
  PaintbrushFineSlashIconDefault,
  PaintbrushFineSlashIconLight,
  PaintbrushFineSlashIconRegular,
  PaintbrushFineSlashIconThin,
  PaintbrushPencilIconDefault,
  PaintbrushPencilIconLight,
  PaintbrushPencilIconRegular,
  PaintbrushPencilIconThin,
  PaintbrushSlashIconDefault,
  PaintbrushSlashIconLight,
  PaintbrushSlashIconRegular,
  PaintbrushSlashIconThin,
  PaletteIconDefault,
  PaletteIconLight,
  PaletteIconRegular,
  PaletteIconThin,
  PaletteBoxesIconDefault,
  PaletteBoxesIconLight,
  PaletteBoxesIconRegular,
  PaletteBoxesIconThin,
  PalletIconLight,
  PalletIconRegular,
  PalletIconThin,
  PalletBoxIconDefault,
  PalletBoxIconLight,
  PalletBoxIconRegular,
  PalletBoxIconThin,
  PanFoodIconDefault,
  PanFoodIconLight,
  PanFoodIconRegular,
  PanFoodIconThin,
  PanFryingIconDefault,
  PanFryingIconLight,
  PanFryingIconRegular,
  PanFryingIconThin,
  PancakesIconDefault,
  PancakesIconLight,
  PancakesIconRegular,
  PancakesIconThin,
  PanelEwsIconDefault,
  PanelEwsIconLight,
  PanelEwsIconRegular,
  PanelEwsIconThin,
  PanelFireIconDefault,
  PanelFireIconLight,
  PanelFireIconRegular,
  PanelFireIconThin,
  PanoramaIconDefault,
  PanoramaIconLight,
  PanoramaIconRegular,
  PanoramaIconThin,
  PantiesIconLight,
  PantiesIconRegular,
  PantiesIconThin,
  PantsIconDefault,
  PantsIconLight,
  PantsIconRegular,
  PantsIconThin,
  PantsStraightIconDefault,
  PantsStraightIconLight,
  PantsStraightIconRegular,
  PantsStraightIconThin,
  PaperPlaneIconDefault,
  PaperPlaneIconLight,
  PaperPlaneIconRegular,
  PaperPlaneIconThin,
  PaperPlaneAltIconDefault,
  PaperPlaneAltIconLight,
  PaperPlaneAltIconRegular,
  PaperPlaneAltIconThin,
  PaperclipIconLight,
  PaperclipIconRegular,
  PaperclipIconThin,
  PaperclipVerticalIconLight,
  PaperclipVerticalIconRegular,
  PaperclipVerticalIconThin,
  ParachuteBoxIconDefault,
  ParachuteBoxIconLight,
  ParachuteBoxIconRegular,
  ParachuteBoxIconThin,
  ParagraphIconDefault,
  ParagraphIconLight,
  ParagraphIconRegular,
  ParagraphIconThin,
  ParagraphLeftIconDefault,
  ParagraphLeftIconLight,
  ParagraphLeftIconRegular,
  ParagraphLeftIconThin,
  ParkingIconDefault,
  ParkingIconLight,
  ParkingIconRegular,
  ParkingIconThin,
  ParkingSlashIconDefault,
  ParkingSlashIconLight,
  ParkingSlashIconRegular,
  ParkingSlashIconThin,
  PartyBellIconDefault,
  PartyBellIconLight,
  PartyBellIconRegular,
  PartyBellIconThin,
  PartyHornIconDefault,
  PartyHornIconLight,
  PartyHornIconRegular,
  PartyHornIconThin,
  PassportIconDefault,
  PassportIconLight,
  PassportIconRegular,
  PassportIconThin,
  PastafarianismIconDefault,
  PastafarianismIconLight,
  PastafarianismIconRegular,
  PastafarianismIconThin,
  PauseIconLight,
  PauseIconRegular,
  PauseIconThin,
  PawIconDefault,
  PawIconLight,
  PawIconRegular,
  PawIconThin,
  PawAltIconDefault,
  PawAltIconLight,
  PawAltIconRegular,
  PawAltIconThin,
  PawClawsIconDefault,
  PawClawsIconLight,
  PawClawsIconRegular,
  PawClawsIconThin,
  PeaceIconDefault,
  PeaceIconLight,
  PeaceIconRegular,
  PeaceIconThin,
  PeachIconDefault,
  PeachIconLight,
  PeachIconRegular,
  PeachIconThin,
  PeanutIconDefault,
  PeanutIconLight,
  PeanutIconRegular,
  PeanutIconThin,
  PeanutsIconDefault,
  PeanutsIconLight,
  PeanutsIconRegular,
  PeanutsIconThin,
  PeapodIconDefault,
  PeapodIconLight,
  PeapodIconRegular,
  PeapodIconThin,
  PearIconDefault,
  PearIconLight,
  PearIconRegular,
  PearIconThin,
  PedestalIconDefault,
  PedestalIconLight,
  PedestalIconRegular,
  PedestalIconThin,
  PegasusIconDefault,
  PegasusIconLight,
  PegasusIconRegular,
  PegasusIconThin,
  PenIconDefault,
  PenIconLight,
  PenIconRegular,
  PenIconThin,
  PenAltIconDefault,
  PenAltIconLight,
  PenAltIconRegular,
  PenAltIconThin,
  PenAltSlashIconDefault,
  PenAltSlashIconLight,
  PenAltSlashIconRegular,
  PenAltSlashIconThin,
  PenCircleIconDefault,
  PenCircleIconLight,
  PenCircleIconRegular,
  PenCircleIconThin,
  PenFancyIconDefault,
  PenFancyIconLight,
  PenFancyIconRegular,
  PenFancyIconThin,
  PenFancySlashIconDefault,
  PenFancySlashIconLight,
  PenFancySlashIconRegular,
  PenFancySlashIconThin,
  PenFieldIconDefault,
  PenFieldIconLight,
  PenFieldIconRegular,
  PenFieldIconThin,
  PenLineIconDefault,
  PenLineIconLight,
  PenLineIconRegular,
  PenLineIconThin,
  PenNibIconDefault,
  PenNibIconLight,
  PenNibIconRegular,
  PenNibIconThin,
  PenNibSlashIconDefault,
  PenNibSlashIconLight,
  PenNibSlashIconRegular,
  PenNibSlashIconThin,
  PenPaintbrushIconDefault,
  PenPaintbrushIconLight,
  PenPaintbrushIconRegular,
  PenPaintbrushIconThin,
  PenRulerIconDefault,
  PenRulerIconLight,
  PenRulerIconRegular,
  PenRulerIconThin,
  PenSlashIconDefault,
  PenSlashIconLight,
  PenSlashIconRegular,
  PenSlashIconThin,
  PenSquareIconDefault,
  PenSquareIconLight,
  PenSquareIconRegular,
  PenSquareIconThin,
  PenSwirlIconDefault,
  PenSwirlIconLight,
  PenSwirlIconRegular,
  PenSwirlIconThin,
  PencilIconDefault,
  PencilIconLight,
  PencilIconRegular,
  PencilIconThin,
  PencilLineIconDefault,
  PencilLineIconLight,
  PencilLineIconRegular,
  PencilLineIconThin,
  PencilMechanicalIconDefault,
  PencilMechanicalIconLight,
  PencilMechanicalIconRegular,
  PencilMechanicalIconThin,
  PencilSlashIconDefault,
  PencilSlashIconLight,
  PencilSlashIconRegular,
  PencilSlashIconThin,
  PentagonIconLight,
  PentagonIconRegular,
  PentagonIconThin,
  PeopleIconDefault,
  PeopleIconLight,
  PeopleIconRegular,
  PeopleIconThin,
  PeopleArrowsIconDefault,
  PeopleArrowsIconLight,
  PeopleArrowsIconRegular,
  PeopleArrowsIconThin,
  PeopleCarryIconDefault,
  PeopleCarryIconLight,
  PeopleCarryIconRegular,
  PeopleCarryIconThin,
  PeopleDressIconDefault,
  PeopleDressIconLight,
  PeopleDressIconRegular,
  PeopleDressIconThin,
  PeopleDressSimpleIconDefault,
  PeopleDressSimpleIconLight,
  PeopleDressSimpleIconRegular,
  PeopleDressSimpleIconThin,
  PeopleGroupIconDefault,
  PeopleGroupIconLight,
  PeopleGroupIconRegular,
  PeopleGroupIconThin,
  PeopleLineIconDefault,
  PeopleLineIconLight,
  PeopleLineIconRegular,
  PeopleLineIconThin,
  PeoplePantsIconDefault,
  PeoplePantsIconLight,
  PeoplePantsIconRegular,
  PeoplePantsIconThin,
  PeoplePantsSimpleIconDefault,
  PeoplePantsSimpleIconLight,
  PeoplePantsSimpleIconRegular,
  PeoplePantsSimpleIconThin,
  PeoplePullingIconDefault,
  PeoplePullingIconLight,
  PeoplePullingIconRegular,
  PeoplePullingIconThin,
  PeopleRobberyIconDefault,
  PeopleRobberyIconLight,
  PeopleRobberyIconRegular,
  PeopleRobberyIconThin,
  PeopleRoofIconDefault,
  PeopleRoofIconLight,
  PeopleRoofIconRegular,
  PeopleRoofIconThin,
  PeopleSimpleIconDefault,
  PeopleSimpleIconLight,
  PeopleSimpleIconRegular,
  PeopleSimpleIconThin,
  PepperIconDefault,
  PepperIconLight,
  PepperIconRegular,
  PepperIconThin,
  PepperHotIconDefault,
  PepperHotIconLight,
  PepperHotIconRegular,
  PepperHotIconThin,
  PercentIconDefault,
  PercentIconLight,
  PercentIconRegular,
  PercentIconThin,
  PeriodIconLight,
  PeriodIconRegular,
  PeriodIconThin,
  PersonArmsRaisedIconDefault,
  PersonArmsRaisedIconLight,
  PersonArmsRaisedIconRegular,
  PersonArmsRaisedIconThin,
  PersonArrowDownToLineIconDefault,
  PersonArrowDownToLineIconLight,
  PersonArrowDownToLineIconRegular,
  PersonArrowDownToLineIconThin,
  PersonArrowUpFromLineIconDefault,
  PersonArrowUpFromLineIconLight,
  PersonArrowUpFromLineIconRegular,
  PersonArrowUpFromLineIconThin,
  PersonBasketballIconDefault,
  PersonBasketballIconLight,
  PersonBasketballIconRegular,
  PersonBasketballIconThin,
  PersonBoothIconDefault,
  PersonBoothIconLight,
  PersonBoothIconRegular,
  PersonBoothIconThin,
  PersonBreastfeedingIconDefault,
  PersonBreastfeedingIconLight,
  PersonBreastfeedingIconRegular,
  PersonBreastfeedingIconThin,
  PersonBurstIconDefault,
  PersonBurstIconLight,
  PersonBurstIconRegular,
  PersonBurstIconThin,
  PersonCaneIconDefault,
  PersonCaneIconLight,
  PersonCaneIconRegular,
  PersonCaneIconThin,
  PersonCarryIconDefault,
  PersonCarryIconLight,
  PersonCarryIconRegular,
  PersonCarryIconThin,
  PersonCarryEmptyIconDefault,
  PersonCarryEmptyIconLight,
  PersonCarryEmptyIconRegular,
  PersonCarryEmptyIconThin,
  PersonChalkboardIconDefault,
  PersonChalkboardIconLight,
  PersonChalkboardIconRegular,
  PersonChalkboardIconThin,
  PersonCircleCheckIconDefault,
  PersonCircleCheckIconLight,
  PersonCircleCheckIconRegular,
  PersonCircleCheckIconThin,
  PersonCircleExclamationIconDefault,
  PersonCircleExclamationIconLight,
  PersonCircleExclamationIconRegular,
  PersonCircleExclamationIconThin,
  PersonCircleMinusIconDefault,
  PersonCircleMinusIconLight,
  PersonCircleMinusIconRegular,
  PersonCircleMinusIconThin,
  PersonCirclePlusIconDefault,
  PersonCirclePlusIconLight,
  PersonCirclePlusIconRegular,
  PersonCirclePlusIconThin,
  PersonCircleQuestionIconDefault,
  PersonCircleQuestionIconLight,
  PersonCircleQuestionIconRegular,
  PersonCircleQuestionIconThin,
  PersonCircleXmarkIconDefault,
  PersonCircleXmarkIconLight,
  PersonCircleXmarkIconRegular,
  PersonCircleXmarkIconThin,
  PersonDollyIconDefault,
  PersonDollyIconLight,
  PersonDollyIconRegular,
  PersonDollyIconThin,
  PersonDollyEmptyIconDefault,
  PersonDollyEmptyIconLight,
  PersonDollyEmptyIconRegular,
  PersonDollyEmptyIconThin,
  PersonDressBurstIconDefault,
  PersonDressBurstIconLight,
  PersonDressBurstIconRegular,
  PersonDressBurstIconThin,
  PersonDressFairyIconDefault,
  PersonDressFairyIconLight,
  PersonDressFairyIconRegular,
  PersonDressFairyIconThin,
  PersonDressSimpleIconDefault,
  PersonDressSimpleIconLight,
  PersonDressSimpleIconRegular,
  PersonDressSimpleIconThin,
  PersonDrowningIconDefault,
  PersonDrowningIconLight,
  PersonDrowningIconRegular,
  PersonDrowningIconThin,
  PersonFairyIconDefault,
  PersonFairyIconLight,
  PersonFairyIconRegular,
  PersonFairyIconThin,
  PersonFallingIconDefault,
  PersonFallingIconLight,
  PersonFallingIconRegular,
  PersonFallingIconThin,
  PersonFallingBurstIconDefault,
  PersonFallingBurstIconLight,
  PersonFallingBurstIconRegular,
  PersonFallingBurstIconThin,
  PersonFromPortalIconDefault,
  PersonFromPortalIconLight,
  PersonFromPortalIconRegular,
  PersonFromPortalIconThin,
  PersonGolfingIconDefault,
  PersonGolfingIconLight,
  PersonGolfingIconRegular,
  PersonGolfingIconThin,
  PersonHalfDressIconDefault,
  PersonHalfDressIconLight,
  PersonHalfDressIconRegular,
  PersonHalfDressIconThin,
  PersonHarassingIconDefault,
  PersonHarassingIconLight,
  PersonHarassingIconRegular,
  PersonHarassingIconThin,
  PersonLimbsWideIconDefault,
  PersonLimbsWideIconLight,
  PersonLimbsWideIconRegular,
  PersonLimbsWideIconThin,
  PersonMeditatingIconDefault,
  PersonMeditatingIconLight,
  PersonMeditatingIconRegular,
  PersonMeditatingIconThin,
  PersonMilitaryPointingIconDefault,
  PersonMilitaryPointingIconLight,
  PersonMilitaryPointingIconRegular,
  PersonMilitaryPointingIconThin,
  PersonMilitaryRifleIconDefault,
  PersonMilitaryRifleIconLight,
  PersonMilitaryRifleIconRegular,
  PersonMilitaryRifleIconThin,
  PersonMilitaryToPersonIconDefault,
  PersonMilitaryToPersonIconLight,
  PersonMilitaryToPersonIconRegular,
  PersonMilitaryToPersonIconThin,
  PersonPinballIconDefault,
  PersonPinballIconLight,
  PersonPinballIconRegular,
  PersonPinballIconThin,
  PersonPrayingIconDefault,
  PersonPrayingIconLight,
  PersonPrayingIconRegular,
  PersonPrayingIconThin,
  PersonPregnantIconDefault,
  PersonPregnantIconLight,
  PersonPregnantIconRegular,
  PersonPregnantIconThin,
  PersonRaysIconDefault,
  PersonRaysIconLight,
  PersonRaysIconRegular,
  PersonRaysIconThin,
  PersonRifleIconDefault,
  PersonRifleIconLight,
  PersonRifleIconRegular,
  PersonRifleIconThin,
  PersonRunningIconDefault,
  PersonRunningIconLight,
  PersonRunningIconRegular,
  PersonRunningIconThin,
  PersonRunningFastIconDefault,
  PersonRunningFastIconLight,
  PersonRunningFastIconRegular,
  PersonRunningFastIconThin,
  PersonSeatIconDefault,
  PersonSeatIconLight,
  PersonSeatIconRegular,
  PersonSeatIconThin,
  PersonSeatReclinedIconDefault,
  PersonSeatReclinedIconLight,
  PersonSeatReclinedIconRegular,
  PersonSeatReclinedIconThin,
  PersonSeatWindowIconDefault,
  PersonSeatWindowIconLight,
  PersonSeatWindowIconRegular,
  PersonSeatWindowIconThin,
  PersonShelterIconDefault,
  PersonShelterIconLight,
  PersonShelterIconRegular,
  PersonShelterIconThin,
  PersonSignIconDefault,
  PersonSignIconLight,
  PersonSignIconRegular,
  PersonSignIconThin,
  PersonSimpleIconDefault,
  PersonSimpleIconLight,
  PersonSimpleIconRegular,
  PersonSimpleIconThin,
  PersonSkatingIconDefault,
  PersonSkatingIconLight,
  PersonSkatingIconRegular,
  PersonSkatingIconThin,
  PersonSkiJumpingIconDefault,
  PersonSkiJumpingIconLight,
  PersonSkiJumpingIconRegular,
  PersonSkiJumpingIconThin,
  PersonSkiLiftIconDefault,
  PersonSkiLiftIconLight,
  PersonSkiLiftIconRegular,
  PersonSkiLiftIconThin,
  PersonSkiingIconDefault,
  PersonSkiingIconLight,
  PersonSkiingIconRegular,
  PersonSkiingIconThin,
  PersonSkiingNordicIconDefault,
  PersonSkiingNordicIconLight,
  PersonSkiingNordicIconRegular,
  PersonSkiingNordicIconThin,
  PersonSleddingIconDefault,
  PersonSleddingIconLight,
  PersonSleddingIconRegular,
  PersonSleddingIconThin,
  PersonSnowboardingIconDefault,
  PersonSnowboardingIconLight,
  PersonSnowboardingIconRegular,
  PersonSnowboardingIconThin,
  PersonSnowmobilingIconDefault,
  PersonSnowmobilingIconLight,
  PersonSnowmobilingIconRegular,
  PersonSnowmobilingIconThin,
  PersonSoccerIconDefault,
  PersonSoccerIconLight,
  PersonSoccerIconRegular,
  PersonSoccerIconThin,
  PersonSwimmingIconDefault,
  PersonSwimmingIconLight,
  PersonSwimmingIconRegular,
  PersonSwimmingIconThin,
  PersonSwimmingPoolIconDefault,
  PersonSwimmingPoolIconLight,
  PersonSwimmingPoolIconRegular,
  PersonSwimmingPoolIconThin,
  PersonSwimmingWaterIconDefault,
  PersonSwimmingWaterIconLight,
  PersonSwimmingWaterIconRegular,
  PersonSwimmingWaterIconThin,
  PersonThroughWindowIconDefault,
  PersonThroughWindowIconLight,
  PersonThroughWindowIconRegular,
  PersonThroughWindowIconThin,
  PersonToDoorIconDefault,
  PersonToDoorIconLight,
  PersonToDoorIconRegular,
  PersonToDoorIconThin,
  PersonToPortalIconDefault,
  PersonToPortalIconLight,
  PersonToPortalIconRegular,
  PersonToPortalIconThin,
  PersonWalkingIconDefault,
  PersonWalkingIconLight,
  PersonWalkingIconRegular,
  PersonWalkingIconThin,
  PersonWalkingArrowLoopLeftIconDefault,
  PersonWalkingArrowLoopLeftIconLight,
  PersonWalkingArrowLoopLeftIconRegular,
  PersonWalkingArrowLoopLeftIconThin,
  PersonWalkingArrowRightIconDefault,
  PersonWalkingArrowRightIconLight,
  PersonWalkingArrowRightIconRegular,
  PersonWalkingArrowRightIconThin,
  PersonWalkingDashedLineArrowRightIconDefault,
  PersonWalkingDashedLineArrowRightIconLight,
  PersonWalkingDashedLineArrowRightIconRegular,
  PersonWalkingDashedLineArrowRightIconThin,
  PersonWalkingLuggageIconDefault,
  PersonWalkingLuggageIconLight,
  PersonWalkingLuggageIconRegular,
  PersonWalkingLuggageIconThin,
  PersonWaterArmsRaisedIconDefault,
  PersonWaterArmsRaisedIconLight,
  PersonWaterArmsRaisedIconRegular,
  PersonWaterArmsRaisedIconThin,
  PersonWavingIconDefault,
  PersonWavingIconLight,
  PersonWavingIconRegular,
  PersonWavingIconThin,
  PeruvianSolesSignIconDefault,
  PeruvianSolesSignIconLight,
  PeruvianSolesSignIconRegular,
  PeruvianSolesSignIconThin,
  PesetaSignIconDefault,
  PesetaSignIconLight,
  PesetaSignIconRegular,
  PesetaSignIconThin,
  PesoSignIconDefault,
  PesoSignIconLight,
  PesoSignIconRegular,
  PesoSignIconThin,
  PhoneIconDefault,
  PhoneIconLight,
  PhoneIconRegular,
  PhoneIconThin,
  PhoneAltIconDefault,
  PhoneAltIconLight,
  PhoneAltIconRegular,
  PhoneAltIconThin,
  PhoneArrowDownIconDefault,
  PhoneArrowDownIconLight,
  PhoneArrowDownIconRegular,
  PhoneArrowDownIconThin,
  PhoneArrowRightIconDefault,
  PhoneArrowRightIconLight,
  PhoneArrowRightIconRegular,
  PhoneArrowRightIconThin,
  PhoneArrowUpIconDefault,
  PhoneArrowUpIconLight,
  PhoneArrowUpIconRegular,
  PhoneArrowUpIconThin,
  PhoneConnectionIconDefault,
  PhoneConnectionIconLight,
  PhoneConnectionIconRegular,
  PhoneConnectionIconThin,
  PhoneHangupIconDefault,
  PhoneHangupIconLight,
  PhoneHangupIconRegular,
  PhoneHangupIconThin,
  PhoneIntercomIconDefault,
  PhoneIntercomIconLight,
  PhoneIntercomIconRegular,
  PhoneIntercomIconThin,
  PhoneMissedIconDefault,
  PhoneMissedIconLight,
  PhoneMissedIconRegular,
  PhoneMissedIconThin,
  PhoneOfficeIconDefault,
  PhoneOfficeIconLight,
  PhoneOfficeIconRegular,
  PhoneOfficeIconThin,
  PhonePlusIconDefault,
  PhonePlusIconLight,
  PhonePlusIconRegular,
  PhonePlusIconThin,
  PhoneRotaryIconDefault,
  PhoneRotaryIconLight,
  PhoneRotaryIconRegular,
  PhoneRotaryIconThin,
  PhoneSlashIconDefault,
  PhoneSlashIconLight,
  PhoneSlashIconRegular,
  PhoneSlashIconThin,
  PhoneSquareIconDefault,
  PhoneSquareIconLight,
  PhoneSquareIconRegular,
  PhoneSquareIconThin,
  PhoneSquareAltIconDefault,
  PhoneSquareAltIconLight,
  PhoneSquareAltIconRegular,
  PhoneSquareAltIconThin,
  PhoneSquareDownIconDefault,
  PhoneSquareDownIconLight,
  PhoneSquareDownIconRegular,
  PhoneSquareDownIconThin,
  PhoneVolumeIconDefault,
  PhoneVolumeIconLight,
  PhoneVolumeIconRegular,
  PhoneVolumeIconThin,
  PhoneWaveformIconDefault,
  PhoneWaveformIconLight,
  PhoneWaveformIconRegular,
  PhoneWaveformIconThin,
  PhoneXmarkIconDefault,
  PhoneXmarkIconLight,
  PhoneXmarkIconRegular,
  PhoneXmarkIconThin,
  PhotoFilmIconDefault,
  PhotoFilmIconLight,
  PhotoFilmIconRegular,
  PhotoFilmIconThin,
  PhotoFilmMusicIconDefault,
  PhotoFilmMusicIconLight,
  PhotoFilmMusicIconRegular,
  PhotoFilmMusicIconThin,
  PiIconLight,
  PiIconRegular,
  PiIconThin,
  PianoIconDefault,
  PianoIconLight,
  PianoIconRegular,
  PianoIconThin,
  PianoKeyboardIconDefault,
  PianoKeyboardIconLight,
  PianoKeyboardIconRegular,
  PianoKeyboardIconThin,
  PickaxeIconDefault,
  PickaxeIconLight,
  PickaxeIconRegular,
  PickaxeIconThin,
  PickleballIconDefault,
  PickleballIconLight,
  PickleballIconRegular,
  PickleballIconThin,
  PictureInPictureIconDefault,
  PictureInPictureIconLight,
  PictureInPictureIconRegular,
  PictureInPictureIconThin,
  PieIconDefault,
  PieIconLight,
  PieIconRegular,
  PieIconThin,
  PigIconDefault,
  PigIconLight,
  PigIconRegular,
  PigIconThin,
  PiggyBankIconDefault,
  PiggyBankIconLight,
  PiggyBankIconRegular,
  PiggyBankIconThin,
  PillsIconDefault,
  PillsIconLight,
  PillsIconRegular,
  PillsIconThin,
  PinataIconDefault,
  PinataIconLight,
  PinataIconRegular,
  PinataIconThin,
  PinballIconDefault,
  PinballIconLight,
  PinballIconRegular,
  PinballIconThin,
  PineappleIconDefault,
  PineappleIconLight,
  PineappleIconRegular,
  PineappleIconThin,
  PingPongPaddleBallIconDefault,
  PingPongPaddleBallIconLight,
  PingPongPaddleBallIconRegular,
  PingPongPaddleBallIconThin,
  PipeIconLight,
  PipeIconRegular,
  PipeIconThin,
  PipeCircleCheckIconDefault,
  PipeCircleCheckIconLight,
  PipeCircleCheckIconRegular,
  PipeCircleCheckIconThin,
  PipeCollarIconDefault,
  PipeCollarIconLight,
  PipeCollarIconRegular,
  PipeCollarIconThin,
  PipeSectionIconDefault,
  PipeSectionIconLight,
  PipeSectionIconRegular,
  PipeSectionIconThin,
  PipeSmokingIconDefault,
  PipeSmokingIconLight,
  PipeSmokingIconRegular,
  PipeSmokingIconThin,
  PipeValveIconDefault,
  PipeValveIconLight,
  PipeValveIconRegular,
  PipeValveIconThin,
  PiscesIconLight,
  PiscesIconRegular,
  PiscesIconThin,
  PizzaIconDefault,
  PizzaIconLight,
  PizzaIconRegular,
  PizzaIconThin,
  PizzaSliceIconDefault,
  PizzaSliceIconLight,
  PizzaSliceIconRegular,
  PizzaSliceIconThin,
  PlaceOfWorshipIconDefault,
  PlaceOfWorshipIconLight,
  PlaceOfWorshipIconRegular,
  PlaceOfWorshipIconThin,
  PlaneIconDefault,
  PlaneIconLight,
  PlaneIconRegular,
  PlaneIconThin,
  PlaneAltIconDefault,
  PlaneAltIconLight,
  PlaneAltIconRegular,
  PlaneAltIconThin,
  PlaneArrivalIconDefault,
  PlaneArrivalIconLight,
  PlaneArrivalIconRegular,
  PlaneArrivalIconThin,
  PlaneCircleCheckIconDefault,
  PlaneCircleCheckIconLight,
  PlaneCircleCheckIconRegular,
  PlaneCircleCheckIconThin,
  PlaneCircleExclamationIconDefault,
  PlaneCircleExclamationIconLight,
  PlaneCircleExclamationIconRegular,
  PlaneCircleExclamationIconThin,
  PlaneCircleXmarkIconDefault,
  PlaneCircleXmarkIconLight,
  PlaneCircleXmarkIconRegular,
  PlaneCircleXmarkIconThin,
  PlaneDepartureIconDefault,
  PlaneDepartureIconLight,
  PlaneDepartureIconRegular,
  PlaneDepartureIconThin,
  PlaneFlyingIconDefault,
  PlaneFlyingIconLight,
  PlaneFlyingIconRegular,
  PlaneFlyingIconThin,
  PlaneLandingGearIconDefault,
  PlaneLandingGearIconLight,
  PlaneLandingGearIconRegular,
  PlaneLandingGearIconThin,
  PlaneLockIconDefault,
  PlaneLockIconLight,
  PlaneLockIconRegular,
  PlaneLockIconThin,
  PlanePropIconDefault,
  PlanePropIconLight,
  PlanePropIconRegular,
  PlanePropIconThin,
  PlaneSlashIconDefault,
  PlaneSlashIconLight,
  PlaneSlashIconRegular,
  PlaneSlashIconThin,
  PlaneTailIconDefault,
  PlaneTailIconLight,
  PlaneTailIconRegular,
  PlaneTailIconThin,
  PlaneUpIconDefault,
  PlaneUpIconLight,
  PlaneUpIconRegular,
  PlaneUpIconThin,
  PlaneUpSlashIconDefault,
  PlaneUpSlashIconLight,
  PlaneUpSlashIconRegular,
  PlaneUpSlashIconThin,
  PlanetMoonIconDefault,
  PlanetMoonIconLight,
  PlanetMoonIconRegular,
  PlanetMoonIconThin,
  PlanetRingedIconDefault,
  PlanetRingedIconLight,
  PlanetRingedIconRegular,
  PlanetRingedIconThin,
  PlantWiltIconDefault,
  PlantWiltIconLight,
  PlantWiltIconRegular,
  PlantWiltIconThin,
  PlateUtensilsIconDefault,
  PlateUtensilsIconLight,
  PlateUtensilsIconRegular,
  PlateUtensilsIconThin,
  PlateWheatIconDefault,
  PlateWheatIconLight,
  PlateWheatIconRegular,
  PlateWheatIconThin,
  PlayIconLight,
  PlayIconRegular,
  PlayIconThin,
  PlayFlipIconLight,
  PlayFlipIconRegular,
  PlayFlipIconThin,
  PlayPauseIconDefault,
  PlayPauseIconLight,
  PlayPauseIconRegular,
  PlayPauseIconThin,
  PlugIconDefault,
  PlugIconLight,
  PlugIconRegular,
  PlugIconThin,
  PlugCircleBoltIconDefault,
  PlugCircleBoltIconLight,
  PlugCircleBoltIconRegular,
  PlugCircleBoltIconThin,
  PlugCircleCheckIconDefault,
  PlugCircleCheckIconLight,
  PlugCircleCheckIconRegular,
  PlugCircleCheckIconThin,
  PlugCircleExclamationIconDefault,
  PlugCircleExclamationIconLight,
  PlugCircleExclamationIconRegular,
  PlugCircleExclamationIconThin,
  PlugCircleMinusIconDefault,
  PlugCircleMinusIconLight,
  PlugCircleMinusIconRegular,
  PlugCircleMinusIconThin,
  PlugCirclePlusIconDefault,
  PlugCirclePlusIconLight,
  PlugCirclePlusIconRegular,
  PlugCirclePlusIconThin,
  PlugCircleXmarkIconDefault,
  PlugCircleXmarkIconLight,
  PlugCircleXmarkIconRegular,
  PlugCircleXmarkIconThin,
  PlusLargeIconLight,
  PlusLargeIconRegular,
  PlusLargeIconThin,
  PlusMinusIconDefault,
  PlusMinusIconLight,
  PlusMinusIconRegular,
  PlusMinusIconThin,
  PlusSquareIconDefault,
  PlusSquareIconLight,
  PlusSquareIconRegular,
  PlusSquareIconThin,
  PodcastIconDefault,
  PodcastIconLight,
  PodcastIconRegular,
  PodcastIconThin,
  PodiumIconDefault,
  PodiumIconLight,
  PodiumIconRegular,
  PodiumIconThin,
  PodiumStarIconDefault,
  PodiumStarIconLight,
  PodiumStarIconRegular,
  PodiumStarIconThin,
  PokerChipIconDefault,
  PokerChipIconLight,
  PokerChipIconRegular,
  PokerChipIconThin,
  PoliceBoxIconDefault,
  PoliceBoxIconLight,
  PoliceBoxIconRegular,
  PoliceBoxIconThin,
  PolishZlotySignIconDefault,
  PolishZlotySignIconLight,
  PolishZlotySignIconRegular,
  PolishZlotySignIconThin,
  PollIconDefault,
  PollIconLight,
  PollIconRegular,
  PollIconThin,
  PollHIconDefault,
  PollHIconLight,
  PollHIconRegular,
  PollHIconThin,
  PollPeopleIconDefault,
  PollPeopleIconLight,
  PollPeopleIconRegular,
  PollPeopleIconThin,
  PompebledIconLight,
  PompebledIconRegular,
  PompebledIconThin,
  PooIconDefault,
  PooIconLight,
  PooIconRegular,
  PooIconThin,
  PooBoltIconDefault,
  PooBoltIconLight,
  PooBoltIconRegular,
  PooBoltIconThin,
  Pool8BallIconDefault,
  Pool8BallIconLight,
  Pool8BallIconRegular,
  Pool8BallIconThin,
  PoopIconDefault,
  PoopIconLight,
  PoopIconRegular,
  PoopIconThin,
  PopcornIconDefault,
  PopcornIconLight,
  PopcornIconRegular,
  PopcornIconThin,
  PopsicleIconDefault,
  PopsicleIconLight,
  PopsicleIconRegular,
  PopsicleIconThin,
  PostageStampIconDefault,
  PostageStampIconLight,
  PostageStampIconRegular,
  PostageStampIconThin,
  PotFoodIconDefault,
  PotFoodIconLight,
  PotFoodIconRegular,
  PotFoodIconThin,
  PotatoIconDefault,
  PotatoIconLight,
  PotatoIconRegular,
  PotatoIconThin,
  PowerOffIconDefault,
  PowerOffIconLight,
  PowerOffIconRegular,
  PowerOffIconThin,
  PrescriptionIconDefault,
  PrescriptionIconLight,
  PrescriptionIconRegular,
  PrescriptionIconThin,
  PrescriptionBottleIconDefault,
  PrescriptionBottleIconLight,
  PrescriptionBottleIconRegular,
  PrescriptionBottleIconThin,
  PrescriptionBottleAltIconDefault,
  PrescriptionBottleAltIconLight,
  PrescriptionBottleAltIconRegular,
  PrescriptionBottleAltIconThin,
  PrescriptionBottlePillIconDefault,
  PrescriptionBottlePillIconLight,
  PrescriptionBottlePillIconRegular,
  PrescriptionBottlePillIconThin,
  PresentationIconDefault,
  PresentationIconLight,
  PresentationIconRegular,
  PresentationIconThin,
  PretzelIconDefault,
  PretzelIconLight,
  PretzelIconRegular,
  PretzelIconThin,
  PrintIconDefault,
  PrintIconLight,
  PrintIconRegular,
  PrintIconThin,
  PrintMagnifyingGlassIconDefault,
  PrintMagnifyingGlassIconLight,
  PrintMagnifyingGlassIconRegular,
  PrintMagnifyingGlassIconThin,
  PrintSlashIconDefault,
  PrintSlashIconLight,
  PrintSlashIconRegular,
  PrintSlashIconThin,
  ProIconDefault,
  ProIconLight,
  ProIconRegular,
  ProIconThin,
  ProjectorIconDefault,
  ProjectorIconLight,
  ProjectorIconRegular,
  ProjectorIconThin,
  PumpIconDefault,
  PumpIconLight,
  PumpIconRegular,
  PumpIconThin,
  PumpImpellerIconDefault,
  PumpImpellerIconLight,
  PumpImpellerIconRegular,
  PumpImpellerIconThin,
  PumpMedicalIconDefault,
  PumpMedicalIconLight,
  PumpMedicalIconRegular,
  PumpMedicalIconThin,
  PumpSoapIconDefault,
  PumpSoapIconLight,
  PumpSoapIconRegular,
  PumpSoapIconThin,
  PumpkinIconDefault,
  PumpkinIconLight,
  PumpkinIconRegular,
  PumpkinIconThin,
  PuzzleIconDefault,
  PuzzleIconLight,
  PuzzleIconRegular,
  PuzzleIconThin,
  PuzzlePieceIconLight,
  PuzzlePieceIconRegular,
  PuzzlePieceIconThin,
  PuzzlePieceAltIconLight,
  PuzzlePieceAltIconRegular,
  PuzzlePieceAltIconThin,
} from "../../../icons/static/duotone/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PVariants = {
  "light": PIconLight,
  "regular": PIconRegular,
  "thin": PIconThin,
};

export const PIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PVariants[variant as keyof typeof PVariants]
      ?? PVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PIcon instead. */
export { PIcon as P };

const PadelVariants = {
  "default": PadelIconDefault,
  "light": PadelIconLight,
  "regular": PadelIconRegular,
  "thin": PadelIconThin,
};

export const PadelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PadelVariants[variant as keyof typeof PadelVariants]
      ?? PadelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PadelIcon instead. */
export { PadelIcon as Padel };

const PadelBallVariants = {
  "default": PadelBallIconDefault,
  "light": PadelBallIconLight,
  "regular": PadelBallIconRegular,
  "thin": PadelBallIconThin,
};

export const PadelBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PadelBallVariants[variant as keyof typeof PadelBallVariants]
      ?? PadelBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PadelBallIcon instead. */
export { PadelBallIcon as PadelBall };

const PageVariants = {
  "light": PageIconLight,
  "regular": PageIconRegular,
  "thin": PageIconThin,
};

export const PageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PageVariants[variant as keyof typeof PageVariants]
      ?? PageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PageIcon instead. */
export { PageIcon as Page };

const PagerVariants = {
  "default": PagerIconDefault,
  "light": PagerIconLight,
  "regular": PagerIconRegular,
  "thin": PagerIconThin,
};

export const PagerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PagerVariants[variant as keyof typeof PagerVariants]
      ?? PagerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PagerIcon instead. */
export { PagerIcon as Pager };

const PaintBrushVariants = {
  "default": PaintBrushIconDefault,
  "light": PaintBrushIconLight,
  "regular": PaintBrushIconRegular,
  "thin": PaintBrushIconThin,
};

export const PaintBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushVariants[variant as keyof typeof PaintBrushVariants]
      ?? PaintBrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushIcon instead. */
export { PaintBrushIcon as PaintBrush };

const PaintBrushAltVariants = {
  "default": PaintBrushAltIconDefault,
  "light": PaintBrushAltIconLight,
  "regular": PaintBrushAltIconRegular,
  "thin": PaintBrushAltIconThin,
};

export const PaintBrushAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushAltVariants[variant as keyof typeof PaintBrushAltVariants]
      ?? PaintBrushAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushAltIcon instead. */
export { PaintBrushAltIcon as PaintBrushAlt };

const PaintRollerVariants = {
  "default": PaintRollerIconDefault,
  "light": PaintRollerIconLight,
  "regular": PaintRollerIconRegular,
  "thin": PaintRollerIconThin,
};

export const PaintRollerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintRollerVariants[variant as keyof typeof PaintRollerVariants]
      ?? PaintRollerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintRollerIcon instead. */
export { PaintRollerIcon as PaintRoller };

const PaintbrushFineSlashVariants = {
  "default": PaintbrushFineSlashIconDefault,
  "light": PaintbrushFineSlashIconLight,
  "regular": PaintbrushFineSlashIconRegular,
  "thin": PaintbrushFineSlashIconThin,
};

export const PaintbrushFineSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushFineSlashVariants[variant as keyof typeof PaintbrushFineSlashVariants]
      ?? PaintbrushFineSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushFineSlashIcon instead. */
export { PaintbrushFineSlashIcon as PaintbrushFineSlash };

const PaintbrushPencilVariants = {
  "default": PaintbrushPencilIconDefault,
  "light": PaintbrushPencilIconLight,
  "regular": PaintbrushPencilIconRegular,
  "thin": PaintbrushPencilIconThin,
};

export const PaintbrushPencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushPencilVariants[variant as keyof typeof PaintbrushPencilVariants]
      ?? PaintbrushPencilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushPencilIcon instead. */
export { PaintbrushPencilIcon as PaintbrushPencil };

const PaintbrushSlashVariants = {
  "default": PaintbrushSlashIconDefault,
  "light": PaintbrushSlashIconLight,
  "regular": PaintbrushSlashIconRegular,
  "thin": PaintbrushSlashIconThin,
};

export const PaintbrushSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushSlashVariants[variant as keyof typeof PaintbrushSlashVariants]
      ?? PaintbrushSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushSlashIcon instead. */
export { PaintbrushSlashIcon as PaintbrushSlash };

const PaletteVariants = {
  "default": PaletteIconDefault,
  "light": PaletteIconLight,
  "regular": PaletteIconRegular,
  "thin": PaletteIconThin,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaletteBoxesVariants = {
  "default": PaletteBoxesIconDefault,
  "light": PaletteBoxesIconLight,
  "regular": PaletteBoxesIconRegular,
  "thin": PaletteBoxesIconThin,
};

export const PaletteBoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteBoxesVariants[variant as keyof typeof PaletteBoxesVariants]
      ?? PaletteBoxesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteBoxesIcon instead. */
export { PaletteBoxesIcon as PaletteBoxes };

const PalletVariants = {
  "light": PalletIconLight,
  "regular": PalletIconRegular,
  "thin": PalletIconThin,
};

export const PalletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PalletVariants[variant as keyof typeof PalletVariants]
      ?? PalletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PalletIcon instead. */
export { PalletIcon as Pallet };

const PalletBoxVariants = {
  "default": PalletBoxIconDefault,
  "light": PalletBoxIconLight,
  "regular": PalletBoxIconRegular,
  "thin": PalletBoxIconThin,
};

export const PalletBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PalletBoxVariants[variant as keyof typeof PalletBoxVariants]
      ?? PalletBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PalletBoxIcon instead. */
export { PalletBoxIcon as PalletBox };

const PanFoodVariants = {
  "default": PanFoodIconDefault,
  "light": PanFoodIconLight,
  "regular": PanFoodIconRegular,
  "thin": PanFoodIconThin,
};

export const PanFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanFoodVariants[variant as keyof typeof PanFoodVariants]
      ?? PanFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanFoodIcon instead. */
export { PanFoodIcon as PanFood };

const PanFryingVariants = {
  "default": PanFryingIconDefault,
  "light": PanFryingIconLight,
  "regular": PanFryingIconRegular,
  "thin": PanFryingIconThin,
};

export const PanFryingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanFryingVariants[variant as keyof typeof PanFryingVariants]
      ?? PanFryingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanFryingIcon instead. */
export { PanFryingIcon as PanFrying };

const PancakesVariants = {
  "default": PancakesIconDefault,
  "light": PancakesIconLight,
  "regular": PancakesIconRegular,
  "thin": PancakesIconThin,
};

export const PancakesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PancakesVariants[variant as keyof typeof PancakesVariants]
      ?? PancakesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PancakesIcon instead. */
export { PancakesIcon as Pancakes };

const PanelEwsVariants = {
  "default": PanelEwsIconDefault,
  "light": PanelEwsIconLight,
  "regular": PanelEwsIconRegular,
  "thin": PanelEwsIconThin,
};

export const PanelEwsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanelEwsVariants[variant as keyof typeof PanelEwsVariants]
      ?? PanelEwsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanelEwsIcon instead. */
export { PanelEwsIcon as PanelEws };

const PanelFireVariants = {
  "default": PanelFireIconDefault,
  "light": PanelFireIconLight,
  "regular": PanelFireIconRegular,
  "thin": PanelFireIconThin,
};

export const PanelFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanelFireVariants[variant as keyof typeof PanelFireVariants]
      ?? PanelFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanelFireIcon instead. */
export { PanelFireIcon as PanelFire };

const PanoramaVariants = {
  "default": PanoramaIconDefault,
  "light": PanoramaIconLight,
  "regular": PanoramaIconRegular,
  "thin": PanoramaIconThin,
};

export const PanoramaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanoramaVariants[variant as keyof typeof PanoramaVariants]
      ?? PanoramaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanoramaIcon instead. */
export { PanoramaIcon as Panorama };

const PantiesVariants = {
  "light": PantiesIconLight,
  "regular": PantiesIconRegular,
  "thin": PantiesIconThin,
};

export const PantiesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantiesVariants[variant as keyof typeof PantiesVariants]
      ?? PantiesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantiesIcon instead. */
export { PantiesIcon as Panties };

const PantsVariants = {
  "default": PantsIconDefault,
  "light": PantsIconLight,
  "regular": PantsIconRegular,
  "thin": PantsIconThin,
};

export const PantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantsVariants[variant as keyof typeof PantsVariants]
      ?? PantsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantsIcon instead. */
export { PantsIcon as Pants };

const PantsStraightVariants = {
  "default": PantsStraightIconDefault,
  "light": PantsStraightIconLight,
  "regular": PantsStraightIconRegular,
  "thin": PantsStraightIconThin,
};

export const PantsStraightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantsStraightVariants[variant as keyof typeof PantsStraightVariants]
      ?? PantsStraightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantsStraightIcon instead. */
export { PantsStraightIcon as PantsStraight };

const PaperPlaneVariants = {
  "default": PaperPlaneIconDefault,
  "light": PaperPlaneIconLight,
  "regular": PaperPlaneIconRegular,
  "thin": PaperPlaneIconThin,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperPlaneAltVariants = {
  "default": PaperPlaneAltIconDefault,
  "light": PaperPlaneAltIconLight,
  "regular": PaperPlaneAltIconRegular,
  "thin": PaperPlaneAltIconThin,
};

export const PaperPlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneAltVariants[variant as keyof typeof PaperPlaneAltVariants]
      ?? PaperPlaneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneAltIcon instead. */
export { PaperPlaneAltIcon as PaperPlaneAlt };

const PaperclipVariants = {
  "light": PaperclipIconLight,
  "regular": PaperclipIconRegular,
  "thin": PaperclipIconThin,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PaperclipVerticalVariants = {
  "light": PaperclipVerticalIconLight,
  "regular": PaperclipVerticalIconRegular,
  "thin": PaperclipVerticalIconThin,
};

export const PaperclipVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVerticalVariants[variant as keyof typeof PaperclipVerticalVariants]
      ?? PaperclipVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipVerticalIcon instead. */
export { PaperclipVerticalIcon as PaperclipVertical };

const ParachuteBoxVariants = {
  "default": ParachuteBoxIconDefault,
  "light": ParachuteBoxIconLight,
  "regular": ParachuteBoxIconRegular,
  "thin": ParachuteBoxIconThin,
};

export const ParachuteBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParachuteBoxVariants[variant as keyof typeof ParachuteBoxVariants]
      ?? ParachuteBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParachuteBoxIcon instead. */
export { ParachuteBoxIcon as ParachuteBox };

const ParagraphVariants = {
  "default": ParagraphIconDefault,
  "light": ParagraphIconLight,
  "regular": ParagraphIconRegular,
  "thin": ParagraphIconThin,
};

export const ParagraphIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParagraphVariants[variant as keyof typeof ParagraphVariants]
      ?? ParagraphVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParagraphIcon instead. */
export { ParagraphIcon as Paragraph };

const ParagraphLeftVariants = {
  "default": ParagraphLeftIconDefault,
  "light": ParagraphLeftIconLight,
  "regular": ParagraphLeftIconRegular,
  "thin": ParagraphLeftIconThin,
};

export const ParagraphLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParagraphLeftVariants[variant as keyof typeof ParagraphLeftVariants]
      ?? ParagraphLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParagraphLeftIcon instead. */
export { ParagraphLeftIcon as ParagraphLeft };

const ParkingVariants = {
  "default": ParkingIconDefault,
  "light": ParkingIconLight,
  "regular": ParkingIconRegular,
  "thin": ParkingIconThin,
};

export const ParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParkingVariants[variant as keyof typeof ParkingVariants]
      ?? ParkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParkingIcon instead. */
export { ParkingIcon as Parking };

const ParkingSlashVariants = {
  "default": ParkingSlashIconDefault,
  "light": ParkingSlashIconLight,
  "regular": ParkingSlashIconRegular,
  "thin": ParkingSlashIconThin,
};

export const ParkingSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParkingSlashVariants[variant as keyof typeof ParkingSlashVariants]
      ?? ParkingSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParkingSlashIcon instead. */
export { ParkingSlashIcon as ParkingSlash };

const PartyBellVariants = {
  "default": PartyBellIconDefault,
  "light": PartyBellIconLight,
  "regular": PartyBellIconRegular,
  "thin": PartyBellIconThin,
};

export const PartyBellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PartyBellVariants[variant as keyof typeof PartyBellVariants]
      ?? PartyBellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PartyBellIcon instead. */
export { PartyBellIcon as PartyBell };

const PartyHornVariants = {
  "default": PartyHornIconDefault,
  "light": PartyHornIconLight,
  "regular": PartyHornIconRegular,
  "thin": PartyHornIconThin,
};

export const PartyHornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PartyHornVariants[variant as keyof typeof PartyHornVariants]
      ?? PartyHornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PartyHornIcon instead. */
export { PartyHornIcon as PartyHorn };

const PassportVariants = {
  "default": PassportIconDefault,
  "light": PassportIconLight,
  "regular": PassportIconRegular,
  "thin": PassportIconThin,
};

export const PassportIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PassportVariants[variant as keyof typeof PassportVariants]
      ?? PassportVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PassportIcon instead. */
export { PassportIcon as Passport };

const PastafarianismVariants = {
  "default": PastafarianismIconDefault,
  "light": PastafarianismIconLight,
  "regular": PastafarianismIconRegular,
  "thin": PastafarianismIconThin,
};

export const PastafarianismIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PastafarianismVariants[variant as keyof typeof PastafarianismVariants]
      ?? PastafarianismVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PastafarianismIcon instead. */
export { PastafarianismIcon as Pastafarianism };

const PauseVariants = {
  "light": PauseIconLight,
  "regular": PauseIconRegular,
  "thin": PauseIconThin,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "default": PawIconDefault,
  "light": PawIconLight,
  "regular": PawIconRegular,
  "thin": PawIconThin,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PawAltVariants = {
  "default": PawAltIconDefault,
  "light": PawAltIconLight,
  "regular": PawAltIconRegular,
  "thin": PawAltIconThin,
};

export const PawAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawAltVariants[variant as keyof typeof PawAltVariants]
      ?? PawAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawAltIcon instead. */
export { PawAltIcon as PawAlt };

const PawClawsVariants = {
  "default": PawClawsIconDefault,
  "light": PawClawsIconLight,
  "regular": PawClawsIconRegular,
  "thin": PawClawsIconThin,
};

export const PawClawsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawClawsVariants[variant as keyof typeof PawClawsVariants]
      ?? PawClawsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawClawsIcon instead. */
export { PawClawsIcon as PawClaws };

const PeaceVariants = {
  "default": PeaceIconDefault,
  "light": PeaceIconLight,
  "regular": PeaceIconRegular,
  "thin": PeaceIconThin,
};

export const PeaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeaceVariants[variant as keyof typeof PeaceVariants]
      ?? PeaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeaceIcon instead. */
export { PeaceIcon as Peace };

const PeachVariants = {
  "default": PeachIconDefault,
  "light": PeachIconLight,
  "regular": PeachIconRegular,
  "thin": PeachIconThin,
};

export const PeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeachVariants[variant as keyof typeof PeachVariants]
      ?? PeachVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeachIcon instead. */
export { PeachIcon as Peach };

const PeanutVariants = {
  "default": PeanutIconDefault,
  "light": PeanutIconLight,
  "regular": PeanutIconRegular,
  "thin": PeanutIconThin,
};

export const PeanutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeanutVariants[variant as keyof typeof PeanutVariants]
      ?? PeanutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeanutIcon instead. */
export { PeanutIcon as Peanut };

const PeanutsVariants = {
  "default": PeanutsIconDefault,
  "light": PeanutsIconLight,
  "regular": PeanutsIconRegular,
  "thin": PeanutsIconThin,
};

export const PeanutsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeanutsVariants[variant as keyof typeof PeanutsVariants]
      ?? PeanutsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeanutsIcon instead. */
export { PeanutsIcon as Peanuts };

const PeapodVariants = {
  "default": PeapodIconDefault,
  "light": PeapodIconLight,
  "regular": PeapodIconRegular,
  "thin": PeapodIconThin,
};

export const PeapodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeapodVariants[variant as keyof typeof PeapodVariants]
      ?? PeapodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeapodIcon instead. */
export { PeapodIcon as Peapod };

const PearVariants = {
  "default": PearIconDefault,
  "light": PearIconLight,
  "regular": PearIconRegular,
  "thin": PearIconThin,
};

export const PearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PearVariants[variant as keyof typeof PearVariants]
      ?? PearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PearIcon instead. */
export { PearIcon as Pear };

const PedestalVariants = {
  "default": PedestalIconDefault,
  "light": PedestalIconLight,
  "regular": PedestalIconRegular,
  "thin": PedestalIconThin,
};

export const PedestalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PedestalVariants[variant as keyof typeof PedestalVariants]
      ?? PedestalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PedestalIcon instead. */
export { PedestalIcon as Pedestal };

const PegasusVariants = {
  "default": PegasusIconDefault,
  "light": PegasusIconLight,
  "regular": PegasusIconRegular,
  "thin": PegasusIconThin,
};

export const PegasusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PegasusVariants[variant as keyof typeof PegasusVariants]
      ?? PegasusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PegasusIcon instead. */
export { PegasusIcon as Pegasus };

const PenVariants = {
  "default": PenIconDefault,
  "light": PenIconLight,
  "regular": PenIconRegular,
  "thin": PenIconThin,
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenVariants[variant as keyof typeof PenVariants]
      ?? PenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenIcon instead. */
export { PenIcon as Pen };

const PenAltVariants = {
  "default": PenAltIconDefault,
  "light": PenAltIconLight,
  "regular": PenAltIconRegular,
  "thin": PenAltIconThin,
};

export const PenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenAltVariants[variant as keyof typeof PenAltVariants]
      ?? PenAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenAltIcon instead. */
export { PenAltIcon as PenAlt };

const PenAltSlashVariants = {
  "default": PenAltSlashIconDefault,
  "light": PenAltSlashIconLight,
  "regular": PenAltSlashIconRegular,
  "thin": PenAltSlashIconThin,
};

export const PenAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenAltSlashVariants[variant as keyof typeof PenAltSlashVariants]
      ?? PenAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenAltSlashIcon instead. */
export { PenAltSlashIcon as PenAltSlash };

const PenCircleVariants = {
  "default": PenCircleIconDefault,
  "light": PenCircleIconLight,
  "regular": PenCircleIconRegular,
  "thin": PenCircleIconThin,
};

export const PenCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenCircleVariants[variant as keyof typeof PenCircleVariants]
      ?? PenCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenCircleIcon instead. */
export { PenCircleIcon as PenCircle };

const PenFancyVariants = {
  "default": PenFancyIconDefault,
  "light": PenFancyIconLight,
  "regular": PenFancyIconRegular,
  "thin": PenFancyIconThin,
};

export const PenFancyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFancyVariants[variant as keyof typeof PenFancyVariants]
      ?? PenFancyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFancyIcon instead. */
export { PenFancyIcon as PenFancy };

const PenFancySlashVariants = {
  "default": PenFancySlashIconDefault,
  "light": PenFancySlashIconLight,
  "regular": PenFancySlashIconRegular,
  "thin": PenFancySlashIconThin,
};

export const PenFancySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFancySlashVariants[variant as keyof typeof PenFancySlashVariants]
      ?? PenFancySlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFancySlashIcon instead. */
export { PenFancySlashIcon as PenFancySlash };

const PenFieldVariants = {
  "default": PenFieldIconDefault,
  "light": PenFieldIconLight,
  "regular": PenFieldIconRegular,
  "thin": PenFieldIconThin,
};

export const PenFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFieldVariants[variant as keyof typeof PenFieldVariants]
      ?? PenFieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFieldIcon instead. */
export { PenFieldIcon as PenField };

const PenLineVariants = {
  "default": PenLineIconDefault,
  "light": PenLineIconLight,
  "regular": PenLineIconRegular,
  "thin": PenLineIconThin,
};

export const PenLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenLineVariants[variant as keyof typeof PenLineVariants]
      ?? PenLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenLineIcon instead. */
export { PenLineIcon as PenLine };

const PenNibVariants = {
  "default": PenNibIconDefault,
  "light": PenNibIconLight,
  "regular": PenNibIconRegular,
  "thin": PenNibIconThin,
};

export const PenNibIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibVariants[variant as keyof typeof PenNibVariants]
      ?? PenNibVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibIcon instead. */
export { PenNibIcon as PenNib };

const PenNibSlashVariants = {
  "default": PenNibSlashIconDefault,
  "light": PenNibSlashIconLight,
  "regular": PenNibSlashIconRegular,
  "thin": PenNibSlashIconThin,
};

export const PenNibSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibSlashVariants[variant as keyof typeof PenNibSlashVariants]
      ?? PenNibSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibSlashIcon instead. */
export { PenNibSlashIcon as PenNibSlash };

const PenPaintbrushVariants = {
  "default": PenPaintbrushIconDefault,
  "light": PenPaintbrushIconLight,
  "regular": PenPaintbrushIconRegular,
  "thin": PenPaintbrushIconThin,
};

export const PenPaintbrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenPaintbrushVariants[variant as keyof typeof PenPaintbrushVariants]
      ?? PenPaintbrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenPaintbrushIcon instead. */
export { PenPaintbrushIcon as PenPaintbrush };

const PenRulerVariants = {
  "default": PenRulerIconDefault,
  "light": PenRulerIconLight,
  "regular": PenRulerIconRegular,
  "thin": PenRulerIconThin,
};

export const PenRulerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenRulerVariants[variant as keyof typeof PenRulerVariants]
      ?? PenRulerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenRulerIcon instead. */
export { PenRulerIcon as PenRuler };

const PenSlashVariants = {
  "default": PenSlashIconDefault,
  "light": PenSlashIconLight,
  "regular": PenSlashIconRegular,
  "thin": PenSlashIconThin,
};

export const PenSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSlashVariants[variant as keyof typeof PenSlashVariants]
      ?? PenSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSlashIcon instead. */
export { PenSlashIcon as PenSlash };

const PenSquareVariants = {
  "default": PenSquareIconDefault,
  "light": PenSquareIconLight,
  "regular": PenSquareIconRegular,
  "thin": PenSquareIconThin,
};

export const PenSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSquareVariants[variant as keyof typeof PenSquareVariants]
      ?? PenSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSquareIcon instead. */
export { PenSquareIcon as PenSquare };

const PenSwirlVariants = {
  "default": PenSwirlIconDefault,
  "light": PenSwirlIconLight,
  "regular": PenSwirlIconRegular,
  "thin": PenSwirlIconThin,
};

export const PenSwirlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSwirlVariants[variant as keyof typeof PenSwirlVariants]
      ?? PenSwirlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSwirlIcon instead. */
export { PenSwirlIcon as PenSwirl };

const PencilVariants = {
  "default": PencilIconDefault,
  "light": PencilIconLight,
  "regular": PencilIconRegular,
  "thin": PencilIconThin,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PencilLineVariants = {
  "default": PencilLineIconDefault,
  "light": PencilLineIconLight,
  "regular": PencilLineIconRegular,
  "thin": PencilLineIconThin,
};

export const PencilLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilLineVariants[variant as keyof typeof PencilLineVariants]
      ?? PencilLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilLineIcon instead. */
export { PencilLineIcon as PencilLine };

const PencilMechanicalVariants = {
  "default": PencilMechanicalIconDefault,
  "light": PencilMechanicalIconLight,
  "regular": PencilMechanicalIconRegular,
  "thin": PencilMechanicalIconThin,
};

export const PencilMechanicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilMechanicalVariants[variant as keyof typeof PencilMechanicalVariants]
      ?? PencilMechanicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilMechanicalIcon instead. */
export { PencilMechanicalIcon as PencilMechanical };

const PencilSlashVariants = {
  "default": PencilSlashIconDefault,
  "light": PencilSlashIconLight,
  "regular": PencilSlashIconRegular,
  "thin": PencilSlashIconThin,
};

export const PencilSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilSlashVariants[variant as keyof typeof PencilSlashVariants]
      ?? PencilSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilSlashIcon instead. */
export { PencilSlashIcon as PencilSlash };

const PentagonVariants = {
  "light": PentagonIconLight,
  "regular": PentagonIconRegular,
  "thin": PentagonIconThin,
};

export const PentagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PentagonVariants[variant as keyof typeof PentagonVariants]
      ?? PentagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PentagonIcon instead. */
export { PentagonIcon as Pentagon };

const PeopleVariants = {
  "default": PeopleIconDefault,
  "light": PeopleIconLight,
  "regular": PeopleIconRegular,
  "thin": PeopleIconThin,
};

export const PeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleVariants[variant as keyof typeof PeopleVariants]
      ?? PeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleIcon instead. */
export { PeopleIcon as People };

const PeopleArrowsVariants = {
  "default": PeopleArrowsIconDefault,
  "light": PeopleArrowsIconLight,
  "regular": PeopleArrowsIconRegular,
  "thin": PeopleArrowsIconThin,
};

export const PeopleArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleArrowsVariants[variant as keyof typeof PeopleArrowsVariants]
      ?? PeopleArrowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleArrowsIcon instead. */
export { PeopleArrowsIcon as PeopleArrows };

const PeopleCarryVariants = {
  "default": PeopleCarryIconDefault,
  "light": PeopleCarryIconLight,
  "regular": PeopleCarryIconRegular,
  "thin": PeopleCarryIconThin,
};

export const PeopleCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleCarryVariants[variant as keyof typeof PeopleCarryVariants]
      ?? PeopleCarryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleCarryIcon instead. */
export { PeopleCarryIcon as PeopleCarry };

const PeopleDressVariants = {
  "default": PeopleDressIconDefault,
  "light": PeopleDressIconLight,
  "regular": PeopleDressIconRegular,
  "thin": PeopleDressIconThin,
};

export const PeopleDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleDressVariants[variant as keyof typeof PeopleDressVariants]
      ?? PeopleDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleDressIcon instead. */
export { PeopleDressIcon as PeopleDress };

const PeopleDressSimpleVariants = {
  "default": PeopleDressSimpleIconDefault,
  "light": PeopleDressSimpleIconLight,
  "regular": PeopleDressSimpleIconRegular,
  "thin": PeopleDressSimpleIconThin,
};

export const PeopleDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleDressSimpleVariants[variant as keyof typeof PeopleDressSimpleVariants]
      ?? PeopleDressSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleDressSimpleIcon instead. */
export { PeopleDressSimpleIcon as PeopleDressSimple };

const PeopleGroupVariants = {
  "default": PeopleGroupIconDefault,
  "light": PeopleGroupIconLight,
  "regular": PeopleGroupIconRegular,
  "thin": PeopleGroupIconThin,
};

export const PeopleGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleGroupVariants[variant as keyof typeof PeopleGroupVariants]
      ?? PeopleGroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleGroupIcon instead. */
export { PeopleGroupIcon as PeopleGroup };

const PeopleLineVariants = {
  "default": PeopleLineIconDefault,
  "light": PeopleLineIconLight,
  "regular": PeopleLineIconRegular,
  "thin": PeopleLineIconThin,
};

export const PeopleLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleLineVariants[variant as keyof typeof PeopleLineVariants]
      ?? PeopleLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleLineIcon instead. */
export { PeopleLineIcon as PeopleLine };

const PeoplePantsVariants = {
  "default": PeoplePantsIconDefault,
  "light": PeoplePantsIconLight,
  "regular": PeoplePantsIconRegular,
  "thin": PeoplePantsIconThin,
};

export const PeoplePantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePantsVariants[variant as keyof typeof PeoplePantsVariants]
      ?? PeoplePantsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePantsIcon instead. */
export { PeoplePantsIcon as PeoplePants };

const PeoplePantsSimpleVariants = {
  "default": PeoplePantsSimpleIconDefault,
  "light": PeoplePantsSimpleIconLight,
  "regular": PeoplePantsSimpleIconRegular,
  "thin": PeoplePantsSimpleIconThin,
};

export const PeoplePantsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePantsSimpleVariants[variant as keyof typeof PeoplePantsSimpleVariants]
      ?? PeoplePantsSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePantsSimpleIcon instead. */
export { PeoplePantsSimpleIcon as PeoplePantsSimple };

const PeoplePullingVariants = {
  "default": PeoplePullingIconDefault,
  "light": PeoplePullingIconLight,
  "regular": PeoplePullingIconRegular,
  "thin": PeoplePullingIconThin,
};

export const PeoplePullingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePullingVariants[variant as keyof typeof PeoplePullingVariants]
      ?? PeoplePullingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePullingIcon instead. */
export { PeoplePullingIcon as PeoplePulling };

const PeopleRobberyVariants = {
  "default": PeopleRobberyIconDefault,
  "light": PeopleRobberyIconLight,
  "regular": PeopleRobberyIconRegular,
  "thin": PeopleRobberyIconThin,
};

export const PeopleRobberyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleRobberyVariants[variant as keyof typeof PeopleRobberyVariants]
      ?? PeopleRobberyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleRobberyIcon instead. */
export { PeopleRobberyIcon as PeopleRobbery };

const PeopleRoofVariants = {
  "default": PeopleRoofIconDefault,
  "light": PeopleRoofIconLight,
  "regular": PeopleRoofIconRegular,
  "thin": PeopleRoofIconThin,
};

export const PeopleRoofIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleRoofVariants[variant as keyof typeof PeopleRoofVariants]
      ?? PeopleRoofVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleRoofIcon instead. */
export { PeopleRoofIcon as PeopleRoof };

const PeopleSimpleVariants = {
  "default": PeopleSimpleIconDefault,
  "light": PeopleSimpleIconLight,
  "regular": PeopleSimpleIconRegular,
  "thin": PeopleSimpleIconThin,
};

export const PeopleSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleSimpleVariants[variant as keyof typeof PeopleSimpleVariants]
      ?? PeopleSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleSimpleIcon instead. */
export { PeopleSimpleIcon as PeopleSimple };

const PepperVariants = {
  "default": PepperIconDefault,
  "light": PepperIconLight,
  "regular": PepperIconRegular,
  "thin": PepperIconThin,
};

export const PepperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PepperVariants[variant as keyof typeof PepperVariants]
      ?? PepperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PepperIcon instead. */
export { PepperIcon as Pepper };

const PepperHotVariants = {
  "default": PepperHotIconDefault,
  "light": PepperHotIconLight,
  "regular": PepperHotIconRegular,
  "thin": PepperHotIconThin,
};

export const PepperHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PepperHotVariants[variant as keyof typeof PepperHotVariants]
      ?? PepperHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PepperHotIcon instead. */
export { PepperHotIcon as PepperHot };

const PercentVariants = {
  "default": PercentIconDefault,
  "light": PercentIconLight,
  "regular": PercentIconRegular,
  "thin": PercentIconThin,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PeriodVariants = {
  "light": PeriodIconLight,
  "regular": PeriodIconRegular,
  "thin": PeriodIconThin,
};

export const PeriodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeriodVariants[variant as keyof typeof PeriodVariants]
      ?? PeriodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeriodIcon instead. */
export { PeriodIcon as Period };

const PersonArmsRaisedVariants = {
  "default": PersonArmsRaisedIconDefault,
  "light": PersonArmsRaisedIconLight,
  "regular": PersonArmsRaisedIconRegular,
  "thin": PersonArmsRaisedIconThin,
};

export const PersonArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArmsRaisedVariants[variant as keyof typeof PersonArmsRaisedVariants]
      ?? PersonArmsRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArmsRaisedIcon instead. */
export { PersonArmsRaisedIcon as PersonArmsRaised };

const PersonArrowDownToLineVariants = {
  "default": PersonArrowDownToLineIconDefault,
  "light": PersonArrowDownToLineIconLight,
  "regular": PersonArrowDownToLineIconRegular,
  "thin": PersonArrowDownToLineIconThin,
};

export const PersonArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArrowDownToLineVariants[variant as keyof typeof PersonArrowDownToLineVariants]
      ?? PersonArrowDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArrowDownToLineIcon instead. */
export { PersonArrowDownToLineIcon as PersonArrowDownToLine };

const PersonArrowUpFromLineVariants = {
  "default": PersonArrowUpFromLineIconDefault,
  "light": PersonArrowUpFromLineIconLight,
  "regular": PersonArrowUpFromLineIconRegular,
  "thin": PersonArrowUpFromLineIconThin,
};

export const PersonArrowUpFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArrowUpFromLineVariants[variant as keyof typeof PersonArrowUpFromLineVariants]
      ?? PersonArrowUpFromLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArrowUpFromLineIcon instead. */
export { PersonArrowUpFromLineIcon as PersonArrowUpFromLine };

const PersonBasketballVariants = {
  "default": PersonBasketballIconDefault,
  "light": PersonBasketballIconLight,
  "regular": PersonBasketballIconRegular,
  "thin": PersonBasketballIconThin,
};

export const PersonBasketballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBasketballVariants[variant as keyof typeof PersonBasketballVariants]
      ?? PersonBasketballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBasketballIcon instead. */
export { PersonBasketballIcon as PersonBasketball };

const PersonBoothVariants = {
  "default": PersonBoothIconDefault,
  "light": PersonBoothIconLight,
  "regular": PersonBoothIconRegular,
  "thin": PersonBoothIconThin,
};

export const PersonBoothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBoothVariants[variant as keyof typeof PersonBoothVariants]
      ?? PersonBoothVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBoothIcon instead. */
export { PersonBoothIcon as PersonBooth };

const PersonBreastfeedingVariants = {
  "default": PersonBreastfeedingIconDefault,
  "light": PersonBreastfeedingIconLight,
  "regular": PersonBreastfeedingIconRegular,
  "thin": PersonBreastfeedingIconThin,
};

export const PersonBreastfeedingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBreastfeedingVariants[variant as keyof typeof PersonBreastfeedingVariants]
      ?? PersonBreastfeedingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBreastfeedingIcon instead. */
export { PersonBreastfeedingIcon as PersonBreastfeeding };

const PersonBurstVariants = {
  "default": PersonBurstIconDefault,
  "light": PersonBurstIconLight,
  "regular": PersonBurstIconRegular,
  "thin": PersonBurstIconThin,
};

export const PersonBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBurstVariants[variant as keyof typeof PersonBurstVariants]
      ?? PersonBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBurstIcon instead. */
export { PersonBurstIcon as PersonBurst };

const PersonCaneVariants = {
  "default": PersonCaneIconDefault,
  "light": PersonCaneIconLight,
  "regular": PersonCaneIconRegular,
  "thin": PersonCaneIconThin,
};

export const PersonCaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCaneVariants[variant as keyof typeof PersonCaneVariants]
      ?? PersonCaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCaneIcon instead. */
export { PersonCaneIcon as PersonCane };

const PersonCarryVariants = {
  "default": PersonCarryIconDefault,
  "light": PersonCarryIconLight,
  "regular": PersonCarryIconRegular,
  "thin": PersonCarryIconThin,
};

export const PersonCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCarryVariants[variant as keyof typeof PersonCarryVariants]
      ?? PersonCarryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCarryIcon instead. */
export { PersonCarryIcon as PersonCarry };

const PersonCarryEmptyVariants = {
  "default": PersonCarryEmptyIconDefault,
  "light": PersonCarryEmptyIconLight,
  "regular": PersonCarryEmptyIconRegular,
  "thin": PersonCarryEmptyIconThin,
};

export const PersonCarryEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCarryEmptyVariants[variant as keyof typeof PersonCarryEmptyVariants]
      ?? PersonCarryEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCarryEmptyIcon instead. */
export { PersonCarryEmptyIcon as PersonCarryEmpty };

const PersonChalkboardVariants = {
  "default": PersonChalkboardIconDefault,
  "light": PersonChalkboardIconLight,
  "regular": PersonChalkboardIconRegular,
  "thin": PersonChalkboardIconThin,
};

export const PersonChalkboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonChalkboardVariants[variant as keyof typeof PersonChalkboardVariants]
      ?? PersonChalkboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonChalkboardIcon instead. */
export { PersonChalkboardIcon as PersonChalkboard };

const PersonCircleCheckVariants = {
  "default": PersonCircleCheckIconDefault,
  "light": PersonCircleCheckIconLight,
  "regular": PersonCircleCheckIconRegular,
  "thin": PersonCircleCheckIconThin,
};

export const PersonCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleCheckVariants[variant as keyof typeof PersonCircleCheckVariants]
      ?? PersonCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleCheckIcon instead. */
export { PersonCircleCheckIcon as PersonCircleCheck };

const PersonCircleExclamationVariants = {
  "default": PersonCircleExclamationIconDefault,
  "light": PersonCircleExclamationIconLight,
  "regular": PersonCircleExclamationIconRegular,
  "thin": PersonCircleExclamationIconThin,
};

export const PersonCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleExclamationVariants[variant as keyof typeof PersonCircleExclamationVariants]
      ?? PersonCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleExclamationIcon instead. */
export { PersonCircleExclamationIcon as PersonCircleExclamation };

const PersonCircleMinusVariants = {
  "default": PersonCircleMinusIconDefault,
  "light": PersonCircleMinusIconLight,
  "regular": PersonCircleMinusIconRegular,
  "thin": PersonCircleMinusIconThin,
};

export const PersonCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleMinusVariants[variant as keyof typeof PersonCircleMinusVariants]
      ?? PersonCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleMinusIcon instead. */
export { PersonCircleMinusIcon as PersonCircleMinus };

const PersonCirclePlusVariants = {
  "default": PersonCirclePlusIconDefault,
  "light": PersonCirclePlusIconLight,
  "regular": PersonCirclePlusIconRegular,
  "thin": PersonCirclePlusIconThin,
};

export const PersonCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCirclePlusVariants[variant as keyof typeof PersonCirclePlusVariants]
      ?? PersonCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCirclePlusIcon instead. */
export { PersonCirclePlusIcon as PersonCirclePlus };

const PersonCircleQuestionVariants = {
  "default": PersonCircleQuestionIconDefault,
  "light": PersonCircleQuestionIconLight,
  "regular": PersonCircleQuestionIconRegular,
  "thin": PersonCircleQuestionIconThin,
};

export const PersonCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleQuestionVariants[variant as keyof typeof PersonCircleQuestionVariants]
      ?? PersonCircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleQuestionIcon instead. */
export { PersonCircleQuestionIcon as PersonCircleQuestion };

const PersonCircleXmarkVariants = {
  "default": PersonCircleXmarkIconDefault,
  "light": PersonCircleXmarkIconLight,
  "regular": PersonCircleXmarkIconRegular,
  "thin": PersonCircleXmarkIconThin,
};

export const PersonCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleXmarkVariants[variant as keyof typeof PersonCircleXmarkVariants]
      ?? PersonCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleXmarkIcon instead. */
export { PersonCircleXmarkIcon as PersonCircleXmark };

const PersonDollyVariants = {
  "default": PersonDollyIconDefault,
  "light": PersonDollyIconLight,
  "regular": PersonDollyIconRegular,
  "thin": PersonDollyIconThin,
};

export const PersonDollyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDollyVariants[variant as keyof typeof PersonDollyVariants]
      ?? PersonDollyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDollyIcon instead. */
export { PersonDollyIcon as PersonDolly };

const PersonDollyEmptyVariants = {
  "default": PersonDollyEmptyIconDefault,
  "light": PersonDollyEmptyIconLight,
  "regular": PersonDollyEmptyIconRegular,
  "thin": PersonDollyEmptyIconThin,
};

export const PersonDollyEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDollyEmptyVariants[variant as keyof typeof PersonDollyEmptyVariants]
      ?? PersonDollyEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDollyEmptyIcon instead. */
export { PersonDollyEmptyIcon as PersonDollyEmpty };

const PersonDressBurstVariants = {
  "default": PersonDressBurstIconDefault,
  "light": PersonDressBurstIconLight,
  "regular": PersonDressBurstIconRegular,
  "thin": PersonDressBurstIconThin,
};

export const PersonDressBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressBurstVariants[variant as keyof typeof PersonDressBurstVariants]
      ?? PersonDressBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressBurstIcon instead. */
export { PersonDressBurstIcon as PersonDressBurst };

const PersonDressFairyVariants = {
  "default": PersonDressFairyIconDefault,
  "light": PersonDressFairyIconLight,
  "regular": PersonDressFairyIconRegular,
  "thin": PersonDressFairyIconThin,
};

export const PersonDressFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressFairyVariants[variant as keyof typeof PersonDressFairyVariants]
      ?? PersonDressFairyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressFairyIcon instead. */
export { PersonDressFairyIcon as PersonDressFairy };

const PersonDressSimpleVariants = {
  "default": PersonDressSimpleIconDefault,
  "light": PersonDressSimpleIconLight,
  "regular": PersonDressSimpleIconRegular,
  "thin": PersonDressSimpleIconThin,
};

export const PersonDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressSimpleVariants[variant as keyof typeof PersonDressSimpleVariants]
      ?? PersonDressSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressSimpleIcon instead. */
export { PersonDressSimpleIcon as PersonDressSimple };

const PersonDrowningVariants = {
  "default": PersonDrowningIconDefault,
  "light": PersonDrowningIconLight,
  "regular": PersonDrowningIconRegular,
  "thin": PersonDrowningIconThin,
};

export const PersonDrowningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDrowningVariants[variant as keyof typeof PersonDrowningVariants]
      ?? PersonDrowningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDrowningIcon instead. */
export { PersonDrowningIcon as PersonDrowning };

const PersonFairyVariants = {
  "default": PersonFairyIconDefault,
  "light": PersonFairyIconLight,
  "regular": PersonFairyIconRegular,
  "thin": PersonFairyIconThin,
};

export const PersonFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFairyVariants[variant as keyof typeof PersonFairyVariants]
      ?? PersonFairyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFairyIcon instead. */
export { PersonFairyIcon as PersonFairy };

const PersonFallingVariants = {
  "default": PersonFallingIconDefault,
  "light": PersonFallingIconLight,
  "regular": PersonFallingIconRegular,
  "thin": PersonFallingIconThin,
};

export const PersonFallingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFallingVariants[variant as keyof typeof PersonFallingVariants]
      ?? PersonFallingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFallingIcon instead. */
export { PersonFallingIcon as PersonFalling };

const PersonFallingBurstVariants = {
  "default": PersonFallingBurstIconDefault,
  "light": PersonFallingBurstIconLight,
  "regular": PersonFallingBurstIconRegular,
  "thin": PersonFallingBurstIconThin,
};

export const PersonFallingBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFallingBurstVariants[variant as keyof typeof PersonFallingBurstVariants]
      ?? PersonFallingBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFallingBurstIcon instead. */
export { PersonFallingBurstIcon as PersonFallingBurst };

const PersonFromPortalVariants = {
  "default": PersonFromPortalIconDefault,
  "light": PersonFromPortalIconLight,
  "regular": PersonFromPortalIconRegular,
  "thin": PersonFromPortalIconThin,
};

export const PersonFromPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFromPortalVariants[variant as keyof typeof PersonFromPortalVariants]
      ?? PersonFromPortalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFromPortalIcon instead. */
export { PersonFromPortalIcon as PersonFromPortal };

const PersonGolfingVariants = {
  "default": PersonGolfingIconDefault,
  "light": PersonGolfingIconLight,
  "regular": PersonGolfingIconRegular,
  "thin": PersonGolfingIconThin,
};

export const PersonGolfingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonGolfingVariants[variant as keyof typeof PersonGolfingVariants]
      ?? PersonGolfingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonGolfingIcon instead. */
export { PersonGolfingIcon as PersonGolfing };

const PersonHalfDressVariants = {
  "default": PersonHalfDressIconDefault,
  "light": PersonHalfDressIconLight,
  "regular": PersonHalfDressIconRegular,
  "thin": PersonHalfDressIconThin,
};

export const PersonHalfDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonHalfDressVariants[variant as keyof typeof PersonHalfDressVariants]
      ?? PersonHalfDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonHalfDressIcon instead. */
export { PersonHalfDressIcon as PersonHalfDress };

const PersonHarassingVariants = {
  "default": PersonHarassingIconDefault,
  "light": PersonHarassingIconLight,
  "regular": PersonHarassingIconRegular,
  "thin": PersonHarassingIconThin,
};

export const PersonHarassingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonHarassingVariants[variant as keyof typeof PersonHarassingVariants]
      ?? PersonHarassingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonHarassingIcon instead. */
export { PersonHarassingIcon as PersonHarassing };

const PersonLimbsWideVariants = {
  "default": PersonLimbsWideIconDefault,
  "light": PersonLimbsWideIconLight,
  "regular": PersonLimbsWideIconRegular,
  "thin": PersonLimbsWideIconThin,
};

export const PersonLimbsWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonLimbsWideVariants[variant as keyof typeof PersonLimbsWideVariants]
      ?? PersonLimbsWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonLimbsWideIcon instead. */
export { PersonLimbsWideIcon as PersonLimbsWide };

const PersonMeditatingVariants = {
  "default": PersonMeditatingIconDefault,
  "light": PersonMeditatingIconLight,
  "regular": PersonMeditatingIconRegular,
  "thin": PersonMeditatingIconThin,
};

export const PersonMeditatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMeditatingVariants[variant as keyof typeof PersonMeditatingVariants]
      ?? PersonMeditatingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMeditatingIcon instead. */
export { PersonMeditatingIcon as PersonMeditating };

const PersonMilitaryPointingVariants = {
  "default": PersonMilitaryPointingIconDefault,
  "light": PersonMilitaryPointingIconLight,
  "regular": PersonMilitaryPointingIconRegular,
  "thin": PersonMilitaryPointingIconThin,
};

export const PersonMilitaryPointingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryPointingVariants[variant as keyof typeof PersonMilitaryPointingVariants]
      ?? PersonMilitaryPointingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryPointingIcon instead. */
export { PersonMilitaryPointingIcon as PersonMilitaryPointing };

const PersonMilitaryRifleVariants = {
  "default": PersonMilitaryRifleIconDefault,
  "light": PersonMilitaryRifleIconLight,
  "regular": PersonMilitaryRifleIconRegular,
  "thin": PersonMilitaryRifleIconThin,
};

export const PersonMilitaryRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryRifleVariants[variant as keyof typeof PersonMilitaryRifleVariants]
      ?? PersonMilitaryRifleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryRifleIcon instead. */
export { PersonMilitaryRifleIcon as PersonMilitaryRifle };

const PersonMilitaryToPersonVariants = {
  "default": PersonMilitaryToPersonIconDefault,
  "light": PersonMilitaryToPersonIconLight,
  "regular": PersonMilitaryToPersonIconRegular,
  "thin": PersonMilitaryToPersonIconThin,
};

export const PersonMilitaryToPersonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryToPersonVariants[variant as keyof typeof PersonMilitaryToPersonVariants]
      ?? PersonMilitaryToPersonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryToPersonIcon instead. */
export { PersonMilitaryToPersonIcon as PersonMilitaryToPerson };

const PersonPinballVariants = {
  "default": PersonPinballIconDefault,
  "light": PersonPinballIconLight,
  "regular": PersonPinballIconRegular,
  "thin": PersonPinballIconThin,
};

export const PersonPinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPinballVariants[variant as keyof typeof PersonPinballVariants]
      ?? PersonPinballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPinballIcon instead. */
export { PersonPinballIcon as PersonPinball };

const PersonPrayingVariants = {
  "default": PersonPrayingIconDefault,
  "light": PersonPrayingIconLight,
  "regular": PersonPrayingIconRegular,
  "thin": PersonPrayingIconThin,
};

export const PersonPrayingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPrayingVariants[variant as keyof typeof PersonPrayingVariants]
      ?? PersonPrayingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPrayingIcon instead. */
export { PersonPrayingIcon as PersonPraying };

const PersonPregnantVariants = {
  "default": PersonPregnantIconDefault,
  "light": PersonPregnantIconLight,
  "regular": PersonPregnantIconRegular,
  "thin": PersonPregnantIconThin,
};

export const PersonPregnantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPregnantVariants[variant as keyof typeof PersonPregnantVariants]
      ?? PersonPregnantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPregnantIcon instead. */
export { PersonPregnantIcon as PersonPregnant };

const PersonRaysVariants = {
  "default": PersonRaysIconDefault,
  "light": PersonRaysIconLight,
  "regular": PersonRaysIconRegular,
  "thin": PersonRaysIconThin,
};

export const PersonRaysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRaysVariants[variant as keyof typeof PersonRaysVariants]
      ?? PersonRaysVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRaysIcon instead. */
export { PersonRaysIcon as PersonRays };

const PersonRifleVariants = {
  "default": PersonRifleIconDefault,
  "light": PersonRifleIconLight,
  "regular": PersonRifleIconRegular,
  "thin": PersonRifleIconThin,
};

export const PersonRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRifleVariants[variant as keyof typeof PersonRifleVariants]
      ?? PersonRifleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRifleIcon instead. */
export { PersonRifleIcon as PersonRifle };

const PersonRunningVariants = {
  "default": PersonRunningIconDefault,
  "light": PersonRunningIconLight,
  "regular": PersonRunningIconRegular,
  "thin": PersonRunningIconThin,
};

export const PersonRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRunningVariants[variant as keyof typeof PersonRunningVariants]
      ?? PersonRunningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRunningIcon instead. */
export { PersonRunningIcon as PersonRunning };

const PersonRunningFastVariants = {
  "default": PersonRunningFastIconDefault,
  "light": PersonRunningFastIconLight,
  "regular": PersonRunningFastIconRegular,
  "thin": PersonRunningFastIconThin,
};

export const PersonRunningFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRunningFastVariants[variant as keyof typeof PersonRunningFastVariants]
      ?? PersonRunningFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRunningFastIcon instead. */
export { PersonRunningFastIcon as PersonRunningFast };

const PersonSeatVariants = {
  "default": PersonSeatIconDefault,
  "light": PersonSeatIconLight,
  "regular": PersonSeatIconRegular,
  "thin": PersonSeatIconThin,
};

export const PersonSeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatVariants[variant as keyof typeof PersonSeatVariants]
      ?? PersonSeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatIcon instead. */
export { PersonSeatIcon as PersonSeat };

const PersonSeatReclinedVariants = {
  "default": PersonSeatReclinedIconDefault,
  "light": PersonSeatReclinedIconLight,
  "regular": PersonSeatReclinedIconRegular,
  "thin": PersonSeatReclinedIconThin,
};

export const PersonSeatReclinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatReclinedVariants[variant as keyof typeof PersonSeatReclinedVariants]
      ?? PersonSeatReclinedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatReclinedIcon instead. */
export { PersonSeatReclinedIcon as PersonSeatReclined };

const PersonSeatWindowVariants = {
  "default": PersonSeatWindowIconDefault,
  "light": PersonSeatWindowIconLight,
  "regular": PersonSeatWindowIconRegular,
  "thin": PersonSeatWindowIconThin,
};

export const PersonSeatWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatWindowVariants[variant as keyof typeof PersonSeatWindowVariants]
      ?? PersonSeatWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatWindowIcon instead. */
export { PersonSeatWindowIcon as PersonSeatWindow };

const PersonShelterVariants = {
  "default": PersonShelterIconDefault,
  "light": PersonShelterIconLight,
  "regular": PersonShelterIconRegular,
  "thin": PersonShelterIconThin,
};

export const PersonShelterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonShelterVariants[variant as keyof typeof PersonShelterVariants]
      ?? PersonShelterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonShelterIcon instead. */
export { PersonShelterIcon as PersonShelter };

const PersonSignVariants = {
  "default": PersonSignIconDefault,
  "light": PersonSignIconLight,
  "regular": PersonSignIconRegular,
  "thin": PersonSignIconThin,
};

export const PersonSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSignVariants[variant as keyof typeof PersonSignVariants]
      ?? PersonSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSignIcon instead. */
export { PersonSignIcon as PersonSign };

const PersonSimpleVariants = {
  "default": PersonSimpleIconDefault,
  "light": PersonSimpleIconLight,
  "regular": PersonSimpleIconRegular,
  "thin": PersonSimpleIconThin,
};

export const PersonSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSimpleVariants[variant as keyof typeof PersonSimpleVariants]
      ?? PersonSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSimpleIcon instead. */
export { PersonSimpleIcon as PersonSimple };

const PersonSkatingVariants = {
  "default": PersonSkatingIconDefault,
  "light": PersonSkatingIconLight,
  "regular": PersonSkatingIconRegular,
  "thin": PersonSkatingIconThin,
};

export const PersonSkatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkatingVariants[variant as keyof typeof PersonSkatingVariants]
      ?? PersonSkatingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkatingIcon instead. */
export { PersonSkatingIcon as PersonSkating };

const PersonSkiJumpingVariants = {
  "default": PersonSkiJumpingIconDefault,
  "light": PersonSkiJumpingIconLight,
  "regular": PersonSkiJumpingIconRegular,
  "thin": PersonSkiJumpingIconThin,
};

export const PersonSkiJumpingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiJumpingVariants[variant as keyof typeof PersonSkiJumpingVariants]
      ?? PersonSkiJumpingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiJumpingIcon instead. */
export { PersonSkiJumpingIcon as PersonSkiJumping };

const PersonSkiLiftVariants = {
  "default": PersonSkiLiftIconDefault,
  "light": PersonSkiLiftIconLight,
  "regular": PersonSkiLiftIconRegular,
  "thin": PersonSkiLiftIconThin,
};

export const PersonSkiLiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiLiftVariants[variant as keyof typeof PersonSkiLiftVariants]
      ?? PersonSkiLiftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiLiftIcon instead. */
export { PersonSkiLiftIcon as PersonSkiLift };

const PersonSkiingVariants = {
  "default": PersonSkiingIconDefault,
  "light": PersonSkiingIconLight,
  "regular": PersonSkiingIconRegular,
  "thin": PersonSkiingIconThin,
};

export const PersonSkiingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiingVariants[variant as keyof typeof PersonSkiingVariants]
      ?? PersonSkiingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiingIcon instead. */
export { PersonSkiingIcon as PersonSkiing };

const PersonSkiingNordicVariants = {
  "default": PersonSkiingNordicIconDefault,
  "light": PersonSkiingNordicIconLight,
  "regular": PersonSkiingNordicIconRegular,
  "thin": PersonSkiingNordicIconThin,
};

export const PersonSkiingNordicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiingNordicVariants[variant as keyof typeof PersonSkiingNordicVariants]
      ?? PersonSkiingNordicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiingNordicIcon instead. */
export { PersonSkiingNordicIcon as PersonSkiingNordic };

const PersonSleddingVariants = {
  "default": PersonSleddingIconDefault,
  "light": PersonSleddingIconLight,
  "regular": PersonSleddingIconRegular,
  "thin": PersonSleddingIconThin,
};

export const PersonSleddingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSleddingVariants[variant as keyof typeof PersonSleddingVariants]
      ?? PersonSleddingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSleddingIcon instead. */
export { PersonSleddingIcon as PersonSledding };

const PersonSnowboardingVariants = {
  "default": PersonSnowboardingIconDefault,
  "light": PersonSnowboardingIconLight,
  "regular": PersonSnowboardingIconRegular,
  "thin": PersonSnowboardingIconThin,
};

export const PersonSnowboardingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSnowboardingVariants[variant as keyof typeof PersonSnowboardingVariants]
      ?? PersonSnowboardingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSnowboardingIcon instead. */
export { PersonSnowboardingIcon as PersonSnowboarding };

const PersonSnowmobilingVariants = {
  "default": PersonSnowmobilingIconDefault,
  "light": PersonSnowmobilingIconLight,
  "regular": PersonSnowmobilingIconRegular,
  "thin": PersonSnowmobilingIconThin,
};

export const PersonSnowmobilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSnowmobilingVariants[variant as keyof typeof PersonSnowmobilingVariants]
      ?? PersonSnowmobilingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSnowmobilingIcon instead. */
export { PersonSnowmobilingIcon as PersonSnowmobiling };

const PersonSoccerVariants = {
  "default": PersonSoccerIconDefault,
  "light": PersonSoccerIconLight,
  "regular": PersonSoccerIconRegular,
  "thin": PersonSoccerIconThin,
};

export const PersonSoccerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSoccerVariants[variant as keyof typeof PersonSoccerVariants]
      ?? PersonSoccerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSoccerIcon instead. */
export { PersonSoccerIcon as PersonSoccer };

const PersonSwimmingVariants = {
  "default": PersonSwimmingIconDefault,
  "light": PersonSwimmingIconLight,
  "regular": PersonSwimmingIconRegular,
  "thin": PersonSwimmingIconThin,
};

export const PersonSwimmingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingVariants[variant as keyof typeof PersonSwimmingVariants]
      ?? PersonSwimmingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingIcon instead. */
export { PersonSwimmingIcon as PersonSwimming };

const PersonSwimmingPoolVariants = {
  "default": PersonSwimmingPoolIconDefault,
  "light": PersonSwimmingPoolIconLight,
  "regular": PersonSwimmingPoolIconRegular,
  "thin": PersonSwimmingPoolIconThin,
};

export const PersonSwimmingPoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingPoolVariants[variant as keyof typeof PersonSwimmingPoolVariants]
      ?? PersonSwimmingPoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingPoolIcon instead. */
export { PersonSwimmingPoolIcon as PersonSwimmingPool };

const PersonSwimmingWaterVariants = {
  "default": PersonSwimmingWaterIconDefault,
  "light": PersonSwimmingWaterIconLight,
  "regular": PersonSwimmingWaterIconRegular,
  "thin": PersonSwimmingWaterIconThin,
};

export const PersonSwimmingWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingWaterVariants[variant as keyof typeof PersonSwimmingWaterVariants]
      ?? PersonSwimmingWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingWaterIcon instead. */
export { PersonSwimmingWaterIcon as PersonSwimmingWater };

const PersonThroughWindowVariants = {
  "default": PersonThroughWindowIconDefault,
  "light": PersonThroughWindowIconLight,
  "regular": PersonThroughWindowIconRegular,
  "thin": PersonThroughWindowIconThin,
};

export const PersonThroughWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonThroughWindowVariants[variant as keyof typeof PersonThroughWindowVariants]
      ?? PersonThroughWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonThroughWindowIcon instead. */
export { PersonThroughWindowIcon as PersonThroughWindow };

const PersonToDoorVariants = {
  "default": PersonToDoorIconDefault,
  "light": PersonToDoorIconLight,
  "regular": PersonToDoorIconRegular,
  "thin": PersonToDoorIconThin,
};

export const PersonToDoorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonToDoorVariants[variant as keyof typeof PersonToDoorVariants]
      ?? PersonToDoorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonToDoorIcon instead. */
export { PersonToDoorIcon as PersonToDoor };

const PersonToPortalVariants = {
  "default": PersonToPortalIconDefault,
  "light": PersonToPortalIconLight,
  "regular": PersonToPortalIconRegular,
  "thin": PersonToPortalIconThin,
};

export const PersonToPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonToPortalVariants[variant as keyof typeof PersonToPortalVariants]
      ?? PersonToPortalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonToPortalIcon instead. */
export { PersonToPortalIcon as PersonToPortal };

const PersonWalkingVariants = {
  "default": PersonWalkingIconDefault,
  "light": PersonWalkingIconLight,
  "regular": PersonWalkingIconRegular,
  "thin": PersonWalkingIconThin,
};

export const PersonWalkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingVariants[variant as keyof typeof PersonWalkingVariants]
      ?? PersonWalkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingIcon instead. */
export { PersonWalkingIcon as PersonWalking };

const PersonWalkingArrowLoopLeftVariants = {
  "default": PersonWalkingArrowLoopLeftIconDefault,
  "light": PersonWalkingArrowLoopLeftIconLight,
  "regular": PersonWalkingArrowLoopLeftIconRegular,
  "thin": PersonWalkingArrowLoopLeftIconThin,
};

export const PersonWalkingArrowLoopLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingArrowLoopLeftVariants[variant as keyof typeof PersonWalkingArrowLoopLeftVariants]
      ?? PersonWalkingArrowLoopLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingArrowLoopLeftIcon instead. */
export { PersonWalkingArrowLoopLeftIcon as PersonWalkingArrowLoopLeft };

const PersonWalkingArrowRightVariants = {
  "default": PersonWalkingArrowRightIconDefault,
  "light": PersonWalkingArrowRightIconLight,
  "regular": PersonWalkingArrowRightIconRegular,
  "thin": PersonWalkingArrowRightIconThin,
};

export const PersonWalkingArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingArrowRightVariants[variant as keyof typeof PersonWalkingArrowRightVariants]
      ?? PersonWalkingArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingArrowRightIcon instead. */
export { PersonWalkingArrowRightIcon as PersonWalkingArrowRight };

const PersonWalkingDashedLineArrowRightVariants = {
  "default": PersonWalkingDashedLineArrowRightIconDefault,
  "light": PersonWalkingDashedLineArrowRightIconLight,
  "regular": PersonWalkingDashedLineArrowRightIconRegular,
  "thin": PersonWalkingDashedLineArrowRightIconThin,
};

export const PersonWalkingDashedLineArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingDashedLineArrowRightVariants[variant as keyof typeof PersonWalkingDashedLineArrowRightVariants]
      ?? PersonWalkingDashedLineArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingDashedLineArrowRightIcon instead. */
export { PersonWalkingDashedLineArrowRightIcon as PersonWalkingDashedLineArrowRight };

const PersonWalkingLuggageVariants = {
  "default": PersonWalkingLuggageIconDefault,
  "light": PersonWalkingLuggageIconLight,
  "regular": PersonWalkingLuggageIconRegular,
  "thin": PersonWalkingLuggageIconThin,
};

export const PersonWalkingLuggageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingLuggageVariants[variant as keyof typeof PersonWalkingLuggageVariants]
      ?? PersonWalkingLuggageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingLuggageIcon instead. */
export { PersonWalkingLuggageIcon as PersonWalkingLuggage };

const PersonWaterArmsRaisedVariants = {
  "default": PersonWaterArmsRaisedIconDefault,
  "light": PersonWaterArmsRaisedIconLight,
  "regular": PersonWaterArmsRaisedIconRegular,
  "thin": PersonWaterArmsRaisedIconThin,
};

export const PersonWaterArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWaterArmsRaisedVariants[variant as keyof typeof PersonWaterArmsRaisedVariants]
      ?? PersonWaterArmsRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWaterArmsRaisedIcon instead. */
export { PersonWaterArmsRaisedIcon as PersonWaterArmsRaised };

const PersonWavingVariants = {
  "default": PersonWavingIconDefault,
  "light": PersonWavingIconLight,
  "regular": PersonWavingIconRegular,
  "thin": PersonWavingIconThin,
};

export const PersonWavingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWavingVariants[variant as keyof typeof PersonWavingVariants]
      ?? PersonWavingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWavingIcon instead. */
export { PersonWavingIcon as PersonWaving };

const PeruvianSolesSignVariants = {
  "default": PeruvianSolesSignIconDefault,
  "light": PeruvianSolesSignIconLight,
  "regular": PeruvianSolesSignIconRegular,
  "thin": PeruvianSolesSignIconThin,
};

export const PeruvianSolesSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeruvianSolesSignVariants[variant as keyof typeof PeruvianSolesSignVariants]
      ?? PeruvianSolesSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeruvianSolesSignIcon instead. */
export { PeruvianSolesSignIcon as PeruvianSolesSign };

const PesetaSignVariants = {
  "default": PesetaSignIconDefault,
  "light": PesetaSignIconLight,
  "regular": PesetaSignIconRegular,
  "thin": PesetaSignIconThin,
};

export const PesetaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PesetaSignVariants[variant as keyof typeof PesetaSignVariants]
      ?? PesetaSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PesetaSignIcon instead. */
export { PesetaSignIcon as PesetaSign };

const PesoSignVariants = {
  "default": PesoSignIconDefault,
  "light": PesoSignIconLight,
  "regular": PesoSignIconRegular,
  "thin": PesoSignIconThin,
};

export const PesoSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PesoSignVariants[variant as keyof typeof PesoSignVariants]
      ?? PesoSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PesoSignIcon instead. */
export { PesoSignIcon as PesoSign };

const PhoneVariants = {
  "default": PhoneIconDefault,
  "light": PhoneIconLight,
  "regular": PhoneIconRegular,
  "thin": PhoneIconThin,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneAltVariants = {
  "default": PhoneAltIconDefault,
  "light": PhoneAltIconLight,
  "regular": PhoneAltIconRegular,
  "thin": PhoneAltIconThin,
};

export const PhoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneAltVariants[variant as keyof typeof PhoneAltVariants]
      ?? PhoneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneAltIcon instead. */
export { PhoneAltIcon as PhoneAlt };

const PhoneArrowDownVariants = {
  "default": PhoneArrowDownIconDefault,
  "light": PhoneArrowDownIconLight,
  "regular": PhoneArrowDownIconRegular,
  "thin": PhoneArrowDownIconThin,
};

export const PhoneArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowDownVariants[variant as keyof typeof PhoneArrowDownVariants]
      ?? PhoneArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowDownIcon instead. */
export { PhoneArrowDownIcon as PhoneArrowDown };

const PhoneArrowRightVariants = {
  "default": PhoneArrowRightIconDefault,
  "light": PhoneArrowRightIconLight,
  "regular": PhoneArrowRightIconRegular,
  "thin": PhoneArrowRightIconThin,
};

export const PhoneArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowRightVariants[variant as keyof typeof PhoneArrowRightVariants]
      ?? PhoneArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowRightIcon instead. */
export { PhoneArrowRightIcon as PhoneArrowRight };

const PhoneArrowUpVariants = {
  "default": PhoneArrowUpIconDefault,
  "light": PhoneArrowUpIconLight,
  "regular": PhoneArrowUpIconRegular,
  "thin": PhoneArrowUpIconThin,
};

export const PhoneArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowUpVariants[variant as keyof typeof PhoneArrowUpVariants]
      ?? PhoneArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowUpIcon instead. */
export { PhoneArrowUpIcon as PhoneArrowUp };

const PhoneConnectionVariants = {
  "default": PhoneConnectionIconDefault,
  "light": PhoneConnectionIconLight,
  "regular": PhoneConnectionIconRegular,
  "thin": PhoneConnectionIconThin,
};

export const PhoneConnectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneConnectionVariants[variant as keyof typeof PhoneConnectionVariants]
      ?? PhoneConnectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneConnectionIcon instead. */
export { PhoneConnectionIcon as PhoneConnection };

const PhoneHangupVariants = {
  "default": PhoneHangupIconDefault,
  "light": PhoneHangupIconLight,
  "regular": PhoneHangupIconRegular,
  "thin": PhoneHangupIconThin,
};

export const PhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneHangupVariants[variant as keyof typeof PhoneHangupVariants]
      ?? PhoneHangupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneHangupIcon instead. */
export { PhoneHangupIcon as PhoneHangup };

const PhoneIntercomVariants = {
  "default": PhoneIntercomIconDefault,
  "light": PhoneIntercomIconLight,
  "regular": PhoneIntercomIconRegular,
  "thin": PhoneIntercomIconThin,
};

export const PhoneIntercomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneIntercomVariants[variant as keyof typeof PhoneIntercomVariants]
      ?? PhoneIntercomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIntercomIcon instead. */
export { PhoneIntercomIcon as PhoneIntercom };

const PhoneMissedVariants = {
  "default": PhoneMissedIconDefault,
  "light": PhoneMissedIconLight,
  "regular": PhoneMissedIconRegular,
  "thin": PhoneMissedIconThin,
};

export const PhoneMissedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneMissedVariants[variant as keyof typeof PhoneMissedVariants]
      ?? PhoneMissedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneMissedIcon instead. */
export { PhoneMissedIcon as PhoneMissed };

const PhoneOfficeVariants = {
  "default": PhoneOfficeIconDefault,
  "light": PhoneOfficeIconLight,
  "regular": PhoneOfficeIconRegular,
  "thin": PhoneOfficeIconThin,
};

export const PhoneOfficeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneOfficeVariants[variant as keyof typeof PhoneOfficeVariants]
      ?? PhoneOfficeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneOfficeIcon instead. */
export { PhoneOfficeIcon as PhoneOffice };

const PhonePlusVariants = {
  "default": PhonePlusIconDefault,
  "light": PhonePlusIconLight,
  "regular": PhonePlusIconRegular,
  "thin": PhonePlusIconThin,
};

export const PhonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhonePlusVariants[variant as keyof typeof PhonePlusVariants]
      ?? PhonePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhonePlusIcon instead. */
export { PhonePlusIcon as PhonePlus };

const PhoneRotaryVariants = {
  "default": PhoneRotaryIconDefault,
  "light": PhoneRotaryIconLight,
  "regular": PhoneRotaryIconRegular,
  "thin": PhoneRotaryIconThin,
};

export const PhoneRotaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneRotaryVariants[variant as keyof typeof PhoneRotaryVariants]
      ?? PhoneRotaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneRotaryIcon instead. */
export { PhoneRotaryIcon as PhoneRotary };

const PhoneSlashVariants = {
  "default": PhoneSlashIconDefault,
  "light": PhoneSlashIconLight,
  "regular": PhoneSlashIconRegular,
  "thin": PhoneSlashIconThin,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PhoneSquareVariants = {
  "default": PhoneSquareIconDefault,
  "light": PhoneSquareIconLight,
  "regular": PhoneSquareIconRegular,
  "thin": PhoneSquareIconThin,
};

export const PhoneSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareVariants[variant as keyof typeof PhoneSquareVariants]
      ?? PhoneSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareIcon instead. */
export { PhoneSquareIcon as PhoneSquare };

const PhoneSquareAltVariants = {
  "default": PhoneSquareAltIconDefault,
  "light": PhoneSquareAltIconLight,
  "regular": PhoneSquareAltIconRegular,
  "thin": PhoneSquareAltIconThin,
};

export const PhoneSquareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareAltVariants[variant as keyof typeof PhoneSquareAltVariants]
      ?? PhoneSquareAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareAltIcon instead. */
export { PhoneSquareAltIcon as PhoneSquareAlt };

const PhoneSquareDownVariants = {
  "default": PhoneSquareDownIconDefault,
  "light": PhoneSquareDownIconLight,
  "regular": PhoneSquareDownIconRegular,
  "thin": PhoneSquareDownIconThin,
};

export const PhoneSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareDownVariants[variant as keyof typeof PhoneSquareDownVariants]
      ?? PhoneSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareDownIcon instead. */
export { PhoneSquareDownIcon as PhoneSquareDown };

const PhoneVolumeVariants = {
  "default": PhoneVolumeIconDefault,
  "light": PhoneVolumeIconLight,
  "regular": PhoneVolumeIconRegular,
  "thin": PhoneVolumeIconThin,
};

export const PhoneVolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVolumeVariants[variant as keyof typeof PhoneVolumeVariants]
      ?? PhoneVolumeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneVolumeIcon instead. */
export { PhoneVolumeIcon as PhoneVolume };

const PhoneWaveformVariants = {
  "default": PhoneWaveformIconDefault,
  "light": PhoneWaveformIconLight,
  "regular": PhoneWaveformIconRegular,
  "thin": PhoneWaveformIconThin,
};

export const PhoneWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneWaveformVariants[variant as keyof typeof PhoneWaveformVariants]
      ?? PhoneWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneWaveformIcon instead. */
export { PhoneWaveformIcon as PhoneWaveform };

const PhoneXmarkVariants = {
  "default": PhoneXmarkIconDefault,
  "light": PhoneXmarkIconLight,
  "regular": PhoneXmarkIconRegular,
  "thin": PhoneXmarkIconThin,
};

export const PhoneXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneXmarkVariants[variant as keyof typeof PhoneXmarkVariants]
      ?? PhoneXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneXmarkIcon instead. */
export { PhoneXmarkIcon as PhoneXmark };

const PhotoFilmVariants = {
  "default": PhotoFilmIconDefault,
  "light": PhotoFilmIconLight,
  "regular": PhotoFilmIconRegular,
  "thin": PhotoFilmIconThin,
};

export const PhotoFilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhotoFilmVariants[variant as keyof typeof PhotoFilmVariants]
      ?? PhotoFilmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhotoFilmIcon instead. */
export { PhotoFilmIcon as PhotoFilm };

const PhotoFilmMusicVariants = {
  "default": PhotoFilmMusicIconDefault,
  "light": PhotoFilmMusicIconLight,
  "regular": PhotoFilmMusicIconRegular,
  "thin": PhotoFilmMusicIconThin,
};

export const PhotoFilmMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhotoFilmMusicVariants[variant as keyof typeof PhotoFilmMusicVariants]
      ?? PhotoFilmMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhotoFilmMusicIcon instead. */
export { PhotoFilmMusicIcon as PhotoFilmMusic };

const PiVariants = {
  "light": PiIconLight,
  "regular": PiIconRegular,
  "thin": PiIconThin,
};

export const PiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiVariants[variant as keyof typeof PiVariants]
      ?? PiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiIcon instead. */
export { PiIcon as Pi };

const PianoVariants = {
  "default": PianoIconDefault,
  "light": PianoIconLight,
  "regular": PianoIconRegular,
  "thin": PianoIconThin,
};

export const PianoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PianoVariants[variant as keyof typeof PianoVariants]
      ?? PianoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PianoIcon instead. */
export { PianoIcon as Piano };

const PianoKeyboardVariants = {
  "default": PianoKeyboardIconDefault,
  "light": PianoKeyboardIconLight,
  "regular": PianoKeyboardIconRegular,
  "thin": PianoKeyboardIconThin,
};

export const PianoKeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PianoKeyboardVariants[variant as keyof typeof PianoKeyboardVariants]
      ?? PianoKeyboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PianoKeyboardIcon instead. */
export { PianoKeyboardIcon as PianoKeyboard };

const PickaxeVariants = {
  "default": PickaxeIconDefault,
  "light": PickaxeIconLight,
  "regular": PickaxeIconRegular,
  "thin": PickaxeIconThin,
};

export const PickaxeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PickaxeVariants[variant as keyof typeof PickaxeVariants]
      ?? PickaxeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PickaxeIcon instead. */
export { PickaxeIcon as Pickaxe };

const PickleballVariants = {
  "default": PickleballIconDefault,
  "light": PickleballIconLight,
  "regular": PickleballIconRegular,
  "thin": PickleballIconThin,
};

export const PickleballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PickleballVariants[variant as keyof typeof PickleballVariants]
      ?? PickleballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PickleballIcon instead. */
export { PickleballIcon as Pickleball };

const PictureInPictureVariants = {
  "default": PictureInPictureIconDefault,
  "light": PictureInPictureIconLight,
  "regular": PictureInPictureIconRegular,
  "thin": PictureInPictureIconThin,
};

export const PictureInPictureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PictureInPictureVariants[variant as keyof typeof PictureInPictureVariants]
      ?? PictureInPictureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PictureInPictureIcon instead. */
export { PictureInPictureIcon as PictureInPicture };

const PieVariants = {
  "default": PieIconDefault,
  "light": PieIconLight,
  "regular": PieIconRegular,
  "thin": PieIconThin,
};

export const PieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PieVariants[variant as keyof typeof PieVariants]
      ?? PieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PieIcon instead. */
export { PieIcon as Pie };

const PigVariants = {
  "default": PigIconDefault,
  "light": PigIconLight,
  "regular": PigIconRegular,
  "thin": PigIconThin,
};

export const PigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PigVariants[variant as keyof typeof PigVariants]
      ?? PigVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PigIcon instead. */
export { PigIcon as Pig };

const PiggyBankVariants = {
  "default": PiggyBankIconDefault,
  "light": PiggyBankIconLight,
  "regular": PiggyBankIconRegular,
  "thin": PiggyBankIconThin,
};

export const PiggyBankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiggyBankVariants[variant as keyof typeof PiggyBankVariants]
      ?? PiggyBankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiggyBankIcon instead. */
export { PiggyBankIcon as PiggyBank };

const PillsVariants = {
  "default": PillsIconDefault,
  "light": PillsIconLight,
  "regular": PillsIconRegular,
  "thin": PillsIconThin,
};

export const PillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PillsVariants[variant as keyof typeof PillsVariants]
      ?? PillsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PillsIcon instead. */
export { PillsIcon as Pills };

const PinataVariants = {
  "default": PinataIconDefault,
  "light": PinataIconLight,
  "regular": PinataIconRegular,
  "thin": PinataIconThin,
};

export const PinataIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PinataVariants[variant as keyof typeof PinataVariants]
      ?? PinataVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PinataIcon instead. */
export { PinataIcon as Pinata };

const PinballVariants = {
  "default": PinballIconDefault,
  "light": PinballIconLight,
  "regular": PinballIconRegular,
  "thin": PinballIconThin,
};

export const PinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PinballVariants[variant as keyof typeof PinballVariants]
      ?? PinballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PinballIcon instead. */
export { PinballIcon as Pinball };

const PineappleVariants = {
  "default": PineappleIconDefault,
  "light": PineappleIconLight,
  "regular": PineappleIconRegular,
  "thin": PineappleIconThin,
};

export const PineappleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PineappleVariants[variant as keyof typeof PineappleVariants]
      ?? PineappleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PineappleIcon instead. */
export { PineappleIcon as Pineapple };

const PingPongPaddleBallVariants = {
  "default": PingPongPaddleBallIconDefault,
  "light": PingPongPaddleBallIconLight,
  "regular": PingPongPaddleBallIconRegular,
  "thin": PingPongPaddleBallIconThin,
};

export const PingPongPaddleBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PingPongPaddleBallVariants[variant as keyof typeof PingPongPaddleBallVariants]
      ?? PingPongPaddleBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PingPongPaddleBallIcon instead. */
export { PingPongPaddleBallIcon as PingPongPaddleBall };

const PipeVariants = {
  "light": PipeIconLight,
  "regular": PipeIconRegular,
  "thin": PipeIconThin,
};

export const PipeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeVariants[variant as keyof typeof PipeVariants]
      ?? PipeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeIcon instead. */
export { PipeIcon as Pipe };

const PipeCircleCheckVariants = {
  "default": PipeCircleCheckIconDefault,
  "light": PipeCircleCheckIconLight,
  "regular": PipeCircleCheckIconRegular,
  "thin": PipeCircleCheckIconThin,
};

export const PipeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeCircleCheckVariants[variant as keyof typeof PipeCircleCheckVariants]
      ?? PipeCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeCircleCheckIcon instead. */
export { PipeCircleCheckIcon as PipeCircleCheck };

const PipeCollarVariants = {
  "default": PipeCollarIconDefault,
  "light": PipeCollarIconLight,
  "regular": PipeCollarIconRegular,
  "thin": PipeCollarIconThin,
};

export const PipeCollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeCollarVariants[variant as keyof typeof PipeCollarVariants]
      ?? PipeCollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeCollarIcon instead. */
export { PipeCollarIcon as PipeCollar };

const PipeSectionVariants = {
  "default": PipeSectionIconDefault,
  "light": PipeSectionIconLight,
  "regular": PipeSectionIconRegular,
  "thin": PipeSectionIconThin,
};

export const PipeSectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeSectionVariants[variant as keyof typeof PipeSectionVariants]
      ?? PipeSectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeSectionIcon instead. */
export { PipeSectionIcon as PipeSection };

const PipeSmokingVariants = {
  "default": PipeSmokingIconDefault,
  "light": PipeSmokingIconLight,
  "regular": PipeSmokingIconRegular,
  "thin": PipeSmokingIconThin,
};

export const PipeSmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeSmokingVariants[variant as keyof typeof PipeSmokingVariants]
      ?? PipeSmokingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeSmokingIcon instead. */
export { PipeSmokingIcon as PipeSmoking };

const PipeValveVariants = {
  "default": PipeValveIconDefault,
  "light": PipeValveIconLight,
  "regular": PipeValveIconRegular,
  "thin": PipeValveIconThin,
};

export const PipeValveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeValveVariants[variant as keyof typeof PipeValveVariants]
      ?? PipeValveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeValveIcon instead. */
export { PipeValveIcon as PipeValve };

const PiscesVariants = {
  "light": PiscesIconLight,
  "regular": PiscesIconRegular,
  "thin": PiscesIconThin,
};

export const PiscesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiscesVariants[variant as keyof typeof PiscesVariants]
      ?? PiscesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiscesIcon instead. */
export { PiscesIcon as Pisces };

const PizzaVariants = {
  "default": PizzaIconDefault,
  "light": PizzaIconLight,
  "regular": PizzaIconRegular,
  "thin": PizzaIconThin,
};

export const PizzaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PizzaVariants[variant as keyof typeof PizzaVariants]
      ?? PizzaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PizzaIcon instead. */
export { PizzaIcon as Pizza };

const PizzaSliceVariants = {
  "default": PizzaSliceIconDefault,
  "light": PizzaSliceIconLight,
  "regular": PizzaSliceIconRegular,
  "thin": PizzaSliceIconThin,
};

export const PizzaSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PizzaSliceVariants[variant as keyof typeof PizzaSliceVariants]
      ?? PizzaSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PizzaSliceIcon instead. */
export { PizzaSliceIcon as PizzaSlice };

const PlaceOfWorshipVariants = {
  "default": PlaceOfWorshipIconDefault,
  "light": PlaceOfWorshipIconLight,
  "regular": PlaceOfWorshipIconRegular,
  "thin": PlaceOfWorshipIconThin,
};

export const PlaceOfWorshipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaceOfWorshipVariants[variant as keyof typeof PlaceOfWorshipVariants]
      ?? PlaceOfWorshipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaceOfWorshipIcon instead. */
export { PlaceOfWorshipIcon as PlaceOfWorship };

const PlaneVariants = {
  "default": PlaneIconDefault,
  "light": PlaneIconLight,
  "regular": PlaneIconRegular,
  "thin": PlaneIconThin,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlaneAltVariants = {
  "default": PlaneAltIconDefault,
  "light": PlaneAltIconLight,
  "regular": PlaneAltIconRegular,
  "thin": PlaneAltIconThin,
};

export const PlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneAltVariants[variant as keyof typeof PlaneAltVariants]
      ?? PlaneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneAltIcon instead. */
export { PlaneAltIcon as PlaneAlt };

const PlaneArrivalVariants = {
  "default": PlaneArrivalIconDefault,
  "light": PlaneArrivalIconLight,
  "regular": PlaneArrivalIconRegular,
  "thin": PlaneArrivalIconThin,
};

export const PlaneArrivalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneArrivalVariants[variant as keyof typeof PlaneArrivalVariants]
      ?? PlaneArrivalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneArrivalIcon instead. */
export { PlaneArrivalIcon as PlaneArrival };

const PlaneCircleCheckVariants = {
  "default": PlaneCircleCheckIconDefault,
  "light": PlaneCircleCheckIconLight,
  "regular": PlaneCircleCheckIconRegular,
  "thin": PlaneCircleCheckIconThin,
};

export const PlaneCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleCheckVariants[variant as keyof typeof PlaneCircleCheckVariants]
      ?? PlaneCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleCheckIcon instead. */
export { PlaneCircleCheckIcon as PlaneCircleCheck };

const PlaneCircleExclamationVariants = {
  "default": PlaneCircleExclamationIconDefault,
  "light": PlaneCircleExclamationIconLight,
  "regular": PlaneCircleExclamationIconRegular,
  "thin": PlaneCircleExclamationIconThin,
};

export const PlaneCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleExclamationVariants[variant as keyof typeof PlaneCircleExclamationVariants]
      ?? PlaneCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleExclamationIcon instead. */
export { PlaneCircleExclamationIcon as PlaneCircleExclamation };

const PlaneCircleXmarkVariants = {
  "default": PlaneCircleXmarkIconDefault,
  "light": PlaneCircleXmarkIconLight,
  "regular": PlaneCircleXmarkIconRegular,
  "thin": PlaneCircleXmarkIconThin,
};

export const PlaneCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleXmarkVariants[variant as keyof typeof PlaneCircleXmarkVariants]
      ?? PlaneCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleXmarkIcon instead. */
export { PlaneCircleXmarkIcon as PlaneCircleXmark };

const PlaneDepartureVariants = {
  "default": PlaneDepartureIconDefault,
  "light": PlaneDepartureIconLight,
  "regular": PlaneDepartureIconRegular,
  "thin": PlaneDepartureIconThin,
};

export const PlaneDepartureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneDepartureVariants[variant as keyof typeof PlaneDepartureVariants]
      ?? PlaneDepartureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneDepartureIcon instead. */
export { PlaneDepartureIcon as PlaneDeparture };

const PlaneFlyingVariants = {
  "default": PlaneFlyingIconDefault,
  "light": PlaneFlyingIconLight,
  "regular": PlaneFlyingIconRegular,
  "thin": PlaneFlyingIconThin,
};

export const PlaneFlyingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneFlyingVariants[variant as keyof typeof PlaneFlyingVariants]
      ?? PlaneFlyingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneFlyingIcon instead. */
export { PlaneFlyingIcon as PlaneFlying };

const PlaneLandingGearVariants = {
  "default": PlaneLandingGearIconDefault,
  "light": PlaneLandingGearIconLight,
  "regular": PlaneLandingGearIconRegular,
  "thin": PlaneLandingGearIconThin,
};

export const PlaneLandingGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneLandingGearVariants[variant as keyof typeof PlaneLandingGearVariants]
      ?? PlaneLandingGearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneLandingGearIcon instead. */
export { PlaneLandingGearIcon as PlaneLandingGear };

const PlaneLockVariants = {
  "default": PlaneLockIconDefault,
  "light": PlaneLockIconLight,
  "regular": PlaneLockIconRegular,
  "thin": PlaneLockIconThin,
};

export const PlaneLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneLockVariants[variant as keyof typeof PlaneLockVariants]
      ?? PlaneLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneLockIcon instead. */
export { PlaneLockIcon as PlaneLock };

const PlanePropVariants = {
  "default": PlanePropIconDefault,
  "light": PlanePropIconLight,
  "regular": PlanePropIconRegular,
  "thin": PlanePropIconThin,
};

export const PlanePropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanePropVariants[variant as keyof typeof PlanePropVariants]
      ?? PlanePropVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanePropIcon instead. */
export { PlanePropIcon as PlaneProp };

const PlaneSlashVariants = {
  "default": PlaneSlashIconDefault,
  "light": PlaneSlashIconLight,
  "regular": PlaneSlashIconRegular,
  "thin": PlaneSlashIconThin,
};

export const PlaneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneSlashVariants[variant as keyof typeof PlaneSlashVariants]
      ?? PlaneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneSlashIcon instead. */
export { PlaneSlashIcon as PlaneSlash };

const PlaneTailVariants = {
  "default": PlaneTailIconDefault,
  "light": PlaneTailIconLight,
  "regular": PlaneTailIconRegular,
  "thin": PlaneTailIconThin,
};

export const PlaneTailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneTailVariants[variant as keyof typeof PlaneTailVariants]
      ?? PlaneTailVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneTailIcon instead. */
export { PlaneTailIcon as PlaneTail };

const PlaneUpVariants = {
  "default": PlaneUpIconDefault,
  "light": PlaneUpIconLight,
  "regular": PlaneUpIconRegular,
  "thin": PlaneUpIconThin,
};

export const PlaneUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpVariants[variant as keyof typeof PlaneUpVariants]
      ?? PlaneUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpIcon instead. */
export { PlaneUpIcon as PlaneUp };

const PlaneUpSlashVariants = {
  "default": PlaneUpSlashIconDefault,
  "light": PlaneUpSlashIconLight,
  "regular": PlaneUpSlashIconRegular,
  "thin": PlaneUpSlashIconThin,
};

export const PlaneUpSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpSlashVariants[variant as keyof typeof PlaneUpSlashVariants]
      ?? PlaneUpSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpSlashIcon instead. */
export { PlaneUpSlashIcon as PlaneUpSlash };

const PlanetMoonVariants = {
  "default": PlanetMoonIconDefault,
  "light": PlanetMoonIconLight,
  "regular": PlanetMoonIconRegular,
  "thin": PlanetMoonIconThin,
};

export const PlanetMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanetMoonVariants[variant as keyof typeof PlanetMoonVariants]
      ?? PlanetMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanetMoonIcon instead. */
export { PlanetMoonIcon as PlanetMoon };

const PlanetRingedVariants = {
  "default": PlanetRingedIconDefault,
  "light": PlanetRingedIconLight,
  "regular": PlanetRingedIconRegular,
  "thin": PlanetRingedIconThin,
};

export const PlanetRingedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanetRingedVariants[variant as keyof typeof PlanetRingedVariants]
      ?? PlanetRingedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanetRingedIcon instead. */
export { PlanetRingedIcon as PlanetRinged };

const PlantWiltVariants = {
  "default": PlantWiltIconDefault,
  "light": PlantWiltIconLight,
  "regular": PlantWiltIconRegular,
  "thin": PlantWiltIconThin,
};

export const PlantWiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlantWiltVariants[variant as keyof typeof PlantWiltVariants]
      ?? PlantWiltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlantWiltIcon instead. */
export { PlantWiltIcon as PlantWilt };

const PlateUtensilsVariants = {
  "default": PlateUtensilsIconDefault,
  "light": PlateUtensilsIconLight,
  "regular": PlateUtensilsIconRegular,
  "thin": PlateUtensilsIconThin,
};

export const PlateUtensilsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlateUtensilsVariants[variant as keyof typeof PlateUtensilsVariants]
      ?? PlateUtensilsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlateUtensilsIcon instead. */
export { PlateUtensilsIcon as PlateUtensils };

const PlateWheatVariants = {
  "default": PlateWheatIconDefault,
  "light": PlateWheatIconLight,
  "regular": PlateWheatIconRegular,
  "thin": PlateWheatIconThin,
};

export const PlateWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlateWheatVariants[variant as keyof typeof PlateWheatVariants]
      ?? PlateWheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlateWheatIcon instead. */
export { PlateWheatIcon as PlateWheat };

const PlayVariants = {
  "light": PlayIconLight,
  "regular": PlayIconRegular,
  "thin": PlayIconThin,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayFlipVariants = {
  "light": PlayFlipIconLight,
  "regular": PlayFlipIconRegular,
  "thin": PlayFlipIconThin,
};

export const PlayFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayFlipVariants[variant as keyof typeof PlayFlipVariants]
      ?? PlayFlipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayFlipIcon instead. */
export { PlayFlipIcon as PlayFlip };

const PlayPauseVariants = {
  "default": PlayPauseIconDefault,
  "light": PlayPauseIconLight,
  "regular": PlayPauseIconRegular,
  "thin": PlayPauseIconThin,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PlugVariants = {
  "default": PlugIconDefault,
  "light": PlugIconLight,
  "regular": PlugIconRegular,
  "thin": PlugIconThin,
};

export const PlugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugVariants[variant as keyof typeof PlugVariants]
      ?? PlugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugIcon instead. */
export { PlugIcon as Plug };

const PlugCircleBoltVariants = {
  "default": PlugCircleBoltIconDefault,
  "light": PlugCircleBoltIconLight,
  "regular": PlugCircleBoltIconRegular,
  "thin": PlugCircleBoltIconThin,
};

export const PlugCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleBoltVariants[variant as keyof typeof PlugCircleBoltVariants]
      ?? PlugCircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleBoltIcon instead. */
export { PlugCircleBoltIcon as PlugCircleBolt };

const PlugCircleCheckVariants = {
  "default": PlugCircleCheckIconDefault,
  "light": PlugCircleCheckIconLight,
  "regular": PlugCircleCheckIconRegular,
  "thin": PlugCircleCheckIconThin,
};

export const PlugCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleCheckVariants[variant as keyof typeof PlugCircleCheckVariants]
      ?? PlugCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleCheckIcon instead. */
export { PlugCircleCheckIcon as PlugCircleCheck };

const PlugCircleExclamationVariants = {
  "default": PlugCircleExclamationIconDefault,
  "light": PlugCircleExclamationIconLight,
  "regular": PlugCircleExclamationIconRegular,
  "thin": PlugCircleExclamationIconThin,
};

export const PlugCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleExclamationVariants[variant as keyof typeof PlugCircleExclamationVariants]
      ?? PlugCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleExclamationIcon instead. */
export { PlugCircleExclamationIcon as PlugCircleExclamation };

const PlugCircleMinusVariants = {
  "default": PlugCircleMinusIconDefault,
  "light": PlugCircleMinusIconLight,
  "regular": PlugCircleMinusIconRegular,
  "thin": PlugCircleMinusIconThin,
};

export const PlugCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleMinusVariants[variant as keyof typeof PlugCircleMinusVariants]
      ?? PlugCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleMinusIcon instead. */
export { PlugCircleMinusIcon as PlugCircleMinus };

const PlugCirclePlusVariants = {
  "default": PlugCirclePlusIconDefault,
  "light": PlugCirclePlusIconLight,
  "regular": PlugCirclePlusIconRegular,
  "thin": PlugCirclePlusIconThin,
};

export const PlugCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCirclePlusVariants[variant as keyof typeof PlugCirclePlusVariants]
      ?? PlugCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCirclePlusIcon instead. */
export { PlugCirclePlusIcon as PlugCirclePlus };

const PlugCircleXmarkVariants = {
  "default": PlugCircleXmarkIconDefault,
  "light": PlugCircleXmarkIconLight,
  "regular": PlugCircleXmarkIconRegular,
  "thin": PlugCircleXmarkIconThin,
};

export const PlugCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleXmarkVariants[variant as keyof typeof PlugCircleXmarkVariants]
      ?? PlugCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleXmarkIcon instead. */
export { PlugCircleXmarkIcon as PlugCircleXmark };

const PlusLargeVariants = {
  "light": PlusLargeIconLight,
  "regular": PlusLargeIconRegular,
  "thin": PlusLargeIconThin,
};

export const PlusLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusLargeVariants[variant as keyof typeof PlusLargeVariants]
      ?? PlusLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusLargeIcon instead. */
export { PlusLargeIcon as PlusLarge };

const PlusMinusVariants = {
  "default": PlusMinusIconDefault,
  "light": PlusMinusIconLight,
  "regular": PlusMinusIconRegular,
  "thin": PlusMinusIconThin,
};

export const PlusMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusMinusVariants[variant as keyof typeof PlusMinusVariants]
      ?? PlusMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusMinusIcon instead. */
export { PlusMinusIcon as PlusMinus };

const PlusSquareVariants = {
  "default": PlusSquareIconDefault,
  "light": PlusSquareIconLight,
  "regular": PlusSquareIconRegular,
  "thin": PlusSquareIconThin,
};

export const PlusSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusSquareVariants[variant as keyof typeof PlusSquareVariants]
      ?? PlusSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusSquareIcon instead. */
export { PlusSquareIcon as PlusSquare };

const PodcastVariants = {
  "default": PodcastIconDefault,
  "light": PodcastIconLight,
  "regular": PodcastIconRegular,
  "thin": PodcastIconThin,
};

export const PodcastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodcastVariants[variant as keyof typeof PodcastVariants]
      ?? PodcastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodcastIcon instead. */
export { PodcastIcon as Podcast };

const PodiumVariants = {
  "default": PodiumIconDefault,
  "light": PodiumIconLight,
  "regular": PodiumIconRegular,
  "thin": PodiumIconThin,
};

export const PodiumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodiumVariants[variant as keyof typeof PodiumVariants]
      ?? PodiumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodiumIcon instead. */
export { PodiumIcon as Podium };

const PodiumStarVariants = {
  "default": PodiumStarIconDefault,
  "light": PodiumStarIconLight,
  "regular": PodiumStarIconRegular,
  "thin": PodiumStarIconThin,
};

export const PodiumStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodiumStarVariants[variant as keyof typeof PodiumStarVariants]
      ?? PodiumStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodiumStarIcon instead. */
export { PodiumStarIcon as PodiumStar };

const PokerChipVariants = {
  "default": PokerChipIconDefault,
  "light": PokerChipIconLight,
  "regular": PokerChipIconRegular,
  "thin": PokerChipIconThin,
};

export const PokerChipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PokerChipVariants[variant as keyof typeof PokerChipVariants]
      ?? PokerChipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PokerChipIcon instead. */
export { PokerChipIcon as PokerChip };

const PoliceBoxVariants = {
  "default": PoliceBoxIconDefault,
  "light": PoliceBoxIconLight,
  "regular": PoliceBoxIconRegular,
  "thin": PoliceBoxIconThin,
};

export const PoliceBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoliceBoxVariants[variant as keyof typeof PoliceBoxVariants]
      ?? PoliceBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoliceBoxIcon instead. */
export { PoliceBoxIcon as PoliceBox };

const PolishZlotySignVariants = {
  "default": PolishZlotySignIconDefault,
  "light": PolishZlotySignIconLight,
  "regular": PolishZlotySignIconRegular,
  "thin": PolishZlotySignIconThin,
};

export const PolishZlotySignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PolishZlotySignVariants[variant as keyof typeof PolishZlotySignVariants]
      ?? PolishZlotySignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PolishZlotySignIcon instead. */
export { PolishZlotySignIcon as PolishZlotySign };

const PollVariants = {
  "default": PollIconDefault,
  "light": PollIconLight,
  "regular": PollIconRegular,
  "thin": PollIconThin,
};

export const PollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollVariants[variant as keyof typeof PollVariants]
      ?? PollVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollIcon instead. */
export { PollIcon as Poll };

const PollHVariants = {
  "default": PollHIconDefault,
  "light": PollHIconLight,
  "regular": PollHIconRegular,
  "thin": PollHIconThin,
};

export const PollHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollHVariants[variant as keyof typeof PollHVariants]
      ?? PollHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollHIcon instead. */
export { PollHIcon as PollH };

const PollPeopleVariants = {
  "default": PollPeopleIconDefault,
  "light": PollPeopleIconLight,
  "regular": PollPeopleIconRegular,
  "thin": PollPeopleIconThin,
};

export const PollPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollPeopleVariants[variant as keyof typeof PollPeopleVariants]
      ?? PollPeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollPeopleIcon instead. */
export { PollPeopleIcon as PollPeople };

const PompebledVariants = {
  "light": PompebledIconLight,
  "regular": PompebledIconRegular,
  "thin": PompebledIconThin,
};

export const PompebledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PompebledVariants[variant as keyof typeof PompebledVariants]
      ?? PompebledVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PompebledIcon instead. */
export { PompebledIcon as Pompebled };

const PooVariants = {
  "default": PooIconDefault,
  "light": PooIconLight,
  "regular": PooIconRegular,
  "thin": PooIconThin,
};

export const PooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PooVariants[variant as keyof typeof PooVariants]
      ?? PooVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PooIcon instead. */
export { PooIcon as Poo };

const PooBoltVariants = {
  "default": PooBoltIconDefault,
  "light": PooBoltIconLight,
  "regular": PooBoltIconRegular,
  "thin": PooBoltIconThin,
};

export const PooBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PooBoltVariants[variant as keyof typeof PooBoltVariants]
      ?? PooBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PooBoltIcon instead. */
export { PooBoltIcon as PooBolt };

const Pool8BallVariants = {
  "default": Pool8BallIconDefault,
  "light": Pool8BallIconLight,
  "regular": Pool8BallIconRegular,
  "thin": Pool8BallIconThin,
};

export const Pool8BallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Pool8BallVariants[variant as keyof typeof Pool8BallVariants]
      ?? Pool8BallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Pool8BallIcon instead. */
export { Pool8BallIcon as Pool8Ball };

const PoopVariants = {
  "default": PoopIconDefault,
  "light": PoopIconLight,
  "regular": PoopIconRegular,
  "thin": PoopIconThin,
};

export const PoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoopVariants[variant as keyof typeof PoopVariants]
      ?? PoopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoopIcon instead. */
export { PoopIcon as Poop };

const PopcornVariants = {
  "default": PopcornIconDefault,
  "light": PopcornIconLight,
  "regular": PopcornIconRegular,
  "thin": PopcornIconThin,
};

export const PopcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PopcornVariants[variant as keyof typeof PopcornVariants]
      ?? PopcornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PopcornIcon instead. */
export { PopcornIcon as Popcorn };

const PopsicleVariants = {
  "default": PopsicleIconDefault,
  "light": PopsicleIconLight,
  "regular": PopsicleIconRegular,
  "thin": PopsicleIconThin,
};

export const PopsicleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PopsicleVariants[variant as keyof typeof PopsicleVariants]
      ?? PopsicleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PopsicleIcon instead. */
export { PopsicleIcon as Popsicle };

const PostageStampVariants = {
  "default": PostageStampIconDefault,
  "light": PostageStampIconLight,
  "regular": PostageStampIconRegular,
  "thin": PostageStampIconThin,
};

export const PostageStampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PostageStampVariants[variant as keyof typeof PostageStampVariants]
      ?? PostageStampVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PostageStampIcon instead. */
export { PostageStampIcon as PostageStamp };

const PotFoodVariants = {
  "default": PotFoodIconDefault,
  "light": PotFoodIconLight,
  "regular": PotFoodIconRegular,
  "thin": PotFoodIconThin,
};

export const PotFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PotFoodVariants[variant as keyof typeof PotFoodVariants]
      ?? PotFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PotFoodIcon instead. */
export { PotFoodIcon as PotFood };

const PotatoVariants = {
  "default": PotatoIconDefault,
  "light": PotatoIconLight,
  "regular": PotatoIconRegular,
  "thin": PotatoIconThin,
};

export const PotatoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PotatoVariants[variant as keyof typeof PotatoVariants]
      ?? PotatoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PotatoIcon instead. */
export { PotatoIcon as Potato };

const PowerOffVariants = {
  "default": PowerOffIconDefault,
  "light": PowerOffIconLight,
  "regular": PowerOffIconRegular,
  "thin": PowerOffIconThin,
};

export const PowerOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PowerOffVariants[variant as keyof typeof PowerOffVariants]
      ?? PowerOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PowerOffIcon instead. */
export { PowerOffIcon as PowerOff };

const PrescriptionVariants = {
  "default": PrescriptionIconDefault,
  "light": PrescriptionIconLight,
  "regular": PrescriptionIconRegular,
  "thin": PrescriptionIconThin,
};

export const PrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionVariants[variant as keyof typeof PrescriptionVariants]
      ?? PrescriptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionIcon instead. */
export { PrescriptionIcon as Prescription };

const PrescriptionBottleVariants = {
  "default": PrescriptionBottleIconDefault,
  "light": PrescriptionBottleIconLight,
  "regular": PrescriptionBottleIconRegular,
  "thin": PrescriptionBottleIconThin,
};

export const PrescriptionBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottleVariants[variant as keyof typeof PrescriptionBottleVariants]
      ?? PrescriptionBottleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottleIcon instead. */
export { PrescriptionBottleIcon as PrescriptionBottle };

const PrescriptionBottleAltVariants = {
  "default": PrescriptionBottleAltIconDefault,
  "light": PrescriptionBottleAltIconLight,
  "regular": PrescriptionBottleAltIconRegular,
  "thin": PrescriptionBottleAltIconThin,
};

export const PrescriptionBottleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottleAltVariants[variant as keyof typeof PrescriptionBottleAltVariants]
      ?? PrescriptionBottleAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottleAltIcon instead. */
export { PrescriptionBottleAltIcon as PrescriptionBottleAlt };

const PrescriptionBottlePillVariants = {
  "default": PrescriptionBottlePillIconDefault,
  "light": PrescriptionBottlePillIconLight,
  "regular": PrescriptionBottlePillIconRegular,
  "thin": PrescriptionBottlePillIconThin,
};

export const PrescriptionBottlePillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottlePillVariants[variant as keyof typeof PrescriptionBottlePillVariants]
      ?? PrescriptionBottlePillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottlePillIcon instead. */
export { PrescriptionBottlePillIcon as PrescriptionBottlePill };

const PresentationVariants = {
  "default": PresentationIconDefault,
  "light": PresentationIconLight,
  "regular": PresentationIconRegular,
  "thin": PresentationIconThin,
};

export const PresentationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PresentationVariants[variant as keyof typeof PresentationVariants]
      ?? PresentationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PresentationIcon instead. */
export { PresentationIcon as Presentation };

const PretzelVariants = {
  "default": PretzelIconDefault,
  "light": PretzelIconLight,
  "regular": PretzelIconRegular,
  "thin": PretzelIconThin,
};

export const PretzelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PretzelVariants[variant as keyof typeof PretzelVariants]
      ?? PretzelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PretzelIcon instead. */
export { PretzelIcon as Pretzel };

const PrintVariants = {
  "default": PrintIconDefault,
  "light": PrintIconLight,
  "regular": PrintIconRegular,
  "thin": PrintIconThin,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };

const PrintMagnifyingGlassVariants = {
  "default": PrintMagnifyingGlassIconDefault,
  "light": PrintMagnifyingGlassIconLight,
  "regular": PrintMagnifyingGlassIconRegular,
  "thin": PrintMagnifyingGlassIconThin,
};

export const PrintMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintMagnifyingGlassVariants[variant as keyof typeof PrintMagnifyingGlassVariants]
      ?? PrintMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintMagnifyingGlassIcon instead. */
export { PrintMagnifyingGlassIcon as PrintMagnifyingGlass };

const PrintSlashVariants = {
  "default": PrintSlashIconDefault,
  "light": PrintSlashIconLight,
  "regular": PrintSlashIconRegular,
  "thin": PrintSlashIconThin,
};

export const PrintSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintSlashVariants[variant as keyof typeof PrintSlashVariants]
      ?? PrintSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintSlashIcon instead. */
export { PrintSlashIcon as PrintSlash };

const ProVariants = {
  "default": ProIconDefault,
  "light": ProIconLight,
  "regular": ProIconRegular,
  "thin": ProIconThin,
};

export const ProIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ProVariants[variant as keyof typeof ProVariants]
      ?? ProVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ProIcon instead. */
export { ProIcon as Pro };

const ProjectorVariants = {
  "default": ProjectorIconDefault,
  "light": ProjectorIconLight,
  "regular": ProjectorIconRegular,
  "thin": ProjectorIconThin,
};

export const ProjectorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ProjectorVariants[variant as keyof typeof ProjectorVariants]
      ?? ProjectorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ProjectorIcon instead. */
export { ProjectorIcon as Projector };

const PumpVariants = {
  "default": PumpIconDefault,
  "light": PumpIconLight,
  "regular": PumpIconRegular,
  "thin": PumpIconThin,
};

export const PumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpVariants[variant as keyof typeof PumpVariants]
      ?? PumpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpIcon instead. */
export { PumpIcon as Pump };

const PumpImpellerVariants = {
  "default": PumpImpellerIconDefault,
  "light": PumpImpellerIconLight,
  "regular": PumpImpellerIconRegular,
  "thin": PumpImpellerIconThin,
};

export const PumpImpellerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpImpellerVariants[variant as keyof typeof PumpImpellerVariants]
      ?? PumpImpellerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpImpellerIcon instead. */
export { PumpImpellerIcon as PumpImpeller };

const PumpMedicalVariants = {
  "default": PumpMedicalIconDefault,
  "light": PumpMedicalIconLight,
  "regular": PumpMedicalIconRegular,
  "thin": PumpMedicalIconThin,
};

export const PumpMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpMedicalVariants[variant as keyof typeof PumpMedicalVariants]
      ?? PumpMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpMedicalIcon instead. */
export { PumpMedicalIcon as PumpMedical };

const PumpSoapVariants = {
  "default": PumpSoapIconDefault,
  "light": PumpSoapIconLight,
  "regular": PumpSoapIconRegular,
  "thin": PumpSoapIconThin,
};

export const PumpSoapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpSoapVariants[variant as keyof typeof PumpSoapVariants]
      ?? PumpSoapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpSoapIcon instead. */
export { PumpSoapIcon as PumpSoap };

const PumpkinVariants = {
  "default": PumpkinIconDefault,
  "light": PumpkinIconLight,
  "regular": PumpkinIconRegular,
  "thin": PumpkinIconThin,
};

export const PumpkinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpkinVariants[variant as keyof typeof PumpkinVariants]
      ?? PumpkinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpkinIcon instead. */
export { PumpkinIcon as Pumpkin };

const PuzzleVariants = {
  "default": PuzzleIconDefault,
  "light": PuzzleIconLight,
  "regular": PuzzleIconRegular,
  "thin": PuzzleIconThin,
};

export const PuzzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzleVariants[variant as keyof typeof PuzzleVariants]
      ?? PuzzleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzleIcon instead. */
export { PuzzleIcon as Puzzle };

const PuzzlePieceVariants = {
  "light": PuzzlePieceIconLight,
  "regular": PuzzlePieceIconRegular,
  "thin": PuzzlePieceIconThin,
};

export const PuzzlePieceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzlePieceVariants[variant as keyof typeof PuzzlePieceVariants]
      ?? PuzzlePieceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzlePieceIcon instead. */
export { PuzzlePieceIcon as PuzzlePiece };

const PuzzlePieceAltVariants = {
  "light": PuzzlePieceAltIconLight,
  "regular": PuzzlePieceAltIconRegular,
  "thin": PuzzlePieceAltIconThin,
};

export const PuzzlePieceAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzlePieceAltVariants[variant as keyof typeof PuzzlePieceAltVariants]
      ?? PuzzlePieceAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzlePieceAltIcon instead. */
export { PuzzlePieceAltIcon as PuzzlePieceAlt };
