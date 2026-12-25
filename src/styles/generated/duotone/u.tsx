import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UIconLight,
  UIconRegular,
  UIconThin,
  UTurnIconDefault,
  UTurnIconLight,
  UTurnIconRegular,
  UTurnIconThin,
  UTurnDownLeftIconDefault,
  UTurnDownLeftIconLight,
  UTurnDownLeftIconRegular,
  UTurnDownLeftIconThin,
  UTurnDownRightIconDefault,
  UTurnDownRightIconLight,
  UTurnDownRightIconRegular,
  UTurnDownRightIconThin,
  UTurnLeftUpIconDefault,
  UTurnLeftUpIconLight,
  UTurnLeftUpIconRegular,
  UTurnLeftUpIconThin,
  UTurnRightDownIconDefault,
  UTurnRightDownIconLight,
  UTurnRightDownIconRegular,
  UTurnRightDownIconThin,
  UTurnRightUpIconDefault,
  UTurnRightUpIconLight,
  UTurnRightUpIconRegular,
  UTurnRightUpIconThin,
  UTurnUpLeftIconDefault,
  UTurnUpLeftIconLight,
  UTurnUpLeftIconRegular,
  UTurnUpLeftIconThin,
  UTurnUpRightIconDefault,
  UTurnUpRightIconLight,
  UTurnUpRightIconRegular,
  UTurnUpRightIconThin,
  UfoIconDefault,
  UfoIconLight,
  UfoIconRegular,
  UfoIconThin,
  UfoBeamIconDefault,
  UfoBeamIconLight,
  UfoBeamIconRegular,
  UfoBeamIconThin,
  UmbrellaIconDefault,
  UmbrellaIconLight,
  UmbrellaIconRegular,
  UmbrellaIconThin,
  UmbrellaAltIconDefault,
  UmbrellaAltIconLight,
  UmbrellaAltIconRegular,
  UmbrellaAltIconThin,
  UmbrellaBeachIconDefault,
  UmbrellaBeachIconLight,
  UmbrellaBeachIconRegular,
  UmbrellaBeachIconThin,
  UnderlineIconDefault,
  UnderlineIconLight,
  UnderlineIconRegular,
  UnderlineIconThin,
  UnicornIconDefault,
  UnicornIconLight,
  UnicornIconRegular,
  UnicornIconThin,
  UnicycleIconDefault,
  UnicycleIconLight,
  UnicycleIconRegular,
  UnicycleIconThin,
  UniformMartialArtsIconDefault,
  UniformMartialArtsIconLight,
  UniformMartialArtsIconRegular,
  UniformMartialArtsIconThin,
  UnionIconLight,
  UnionIconRegular,
  UnionIconThin,
  UniversalAccessIconDefault,
  UniversalAccessIconLight,
  UniversalAccessIconRegular,
  UniversalAccessIconThin,
  UnlockIconDefault,
  UnlockIconLight,
  UnlockIconRegular,
  UnlockIconThin,
  UnlockAltIconDefault,
  UnlockAltIconLight,
  UnlockAltIconRegular,
  UnlockAltIconThin,
  UpFromBracketIconDefault,
  UpFromBracketIconLight,
  UpFromBracketIconRegular,
  UpFromBracketIconThin,
  UpFromDottedLineIconDefault,
  UpFromDottedLineIconLight,
  UpFromDottedLineIconRegular,
  UpFromDottedLineIconThin,
  UpLeftIconDefault,
  UpLeftIconLight,
  UpLeftIconRegular,
  UpLeftIconThin,
  UpLongToLineIconDefault,
  UpLongToLineIconLight,
  UpLongToLineIconRegular,
  UpLongToLineIconThin,
  UpRightIconDefault,
  UpRightIconLight,
  UpRightIconRegular,
  UpRightIconThin,
  UpToBracketIconDefault,
  UpToBracketIconLight,
  UpToBracketIconRegular,
  UpToBracketIconThin,
  UpToDottedLineIconDefault,
  UpToDottedLineIconLight,
  UpToDottedLineIconRegular,
  UpToDottedLineIconThin,
  UploadIconDefault,
  UploadIconLight,
  UploadIconRegular,
  UploadIconThin,
  UsbDriveIconDefault,
  UsbDriveIconLight,
  UsbDriveIconRegular,
  UsbDriveIconThin,
  UserIconDefault,
  UserIconLight,
  UserIconRegular,
  UserIconThin,
  UserAlienIconDefault,
  UserAlienIconLight,
  UserAlienIconRegular,
  UserAlienIconThin,
  UserAltSlashIconDefault,
  UserAltSlashIconLight,
  UserAltSlashIconRegular,
  UserAltSlashIconThin,
  UserAstronautIconDefault,
  UserAstronautIconLight,
  UserAstronautIconRegular,
  UserAstronautIconThin,
  UserBeardIconDefault,
  UserBeardIconLight,
  UserBeardIconRegular,
  UserBeardIconThin,
  UserBeardBoltIconDefault,
  UserBeardBoltIconLight,
  UserBeardBoltIconRegular,
  UserBeardBoltIconThin,
  UserBountyHunterIconDefault,
  UserBountyHunterIconLight,
  UserBountyHunterIconRegular,
  UserBountyHunterIconThin,
  UserCheckIconDefault,
  UserCheckIconLight,
  UserCheckIconRegular,
  UserCheckIconThin,
  UserChefIconDefault,
  UserChefIconLight,
  UserChefIconRegular,
  UserChefIconThin,
  UserChefHairLongIconDefault,
  UserChefHairLongIconLight,
  UserChefHairLongIconRegular,
  UserChefHairLongIconThin,
  UserCircleMinusIconDefault,
  UserCircleMinusIconLight,
  UserCircleMinusIconRegular,
  UserCircleMinusIconThin,
  UserCirclePlusIconDefault,
  UserCirclePlusIconLight,
  UserCirclePlusIconRegular,
  UserCirclePlusIconThin,
  UserClockIconDefault,
  UserClockIconLight,
  UserClockIconRegular,
  UserClockIconThin,
  UserCogIconDefault,
  UserCogIconLight,
  UserCogIconRegular,
  UserCogIconThin,
  UserConstructionIconDefault,
  UserConstructionIconLight,
  UserConstructionIconRegular,
  UserConstructionIconThin,
  UserCowboyIconDefault,
  UserCowboyIconLight,
  UserCowboyIconRegular,
  UserCowboyIconThin,
  UserCrownIconDefault,
  UserCrownIconLight,
  UserCrownIconRegular,
  UserCrownIconThin,
  UserDashedIconDefault,
  UserDashedIconLight,
  UserDashedIconRegular,
  UserDashedIconThin,
  UserDoctorIconDefault,
  UserDoctorIconLight,
  UserDoctorIconRegular,
  UserDoctorIconThin,
  UserDoctorHairIconDefault,
  UserDoctorHairIconLight,
  UserDoctorHairIconRegular,
  UserDoctorHairIconThin,
  UserDoctorHairLongIconDefault,
  UserDoctorHairLongIconLight,
  UserDoctorHairLongIconRegular,
  UserDoctorHairLongIconThin,
  UserDoctorHairMulletIconDefault,
  UserDoctorHairMulletIconLight,
  UserDoctorHairMulletIconRegular,
  UserDoctorHairMulletIconThin,
  UserDoctorMessageIconDefault,
  UserDoctorMessageIconLight,
  UserDoctorMessageIconRegular,
  UserDoctorMessageIconThin,
  UserEditIconDefault,
  UserEditIconLight,
  UserEditIconRegular,
  UserEditIconThin,
  UserFriendsIconDefault,
  UserFriendsIconLight,
  UserFriendsIconRegular,
  UserFriendsIconThin,
  UserGraduateIconDefault,
  UserGraduateIconLight,
  UserGraduateIconRegular,
  UserGraduateIconThin,
  UserGroupCrownIconDefault,
  UserGroupCrownIconLight,
  UserGroupCrownIconRegular,
  UserGroupCrownIconThin,
  UserGroupSimpleIconDefault,
  UserGroupSimpleIconLight,
  UserGroupSimpleIconRegular,
  UserGroupSimpleIconThin,
  UserHairIconDefault,
  UserHairIconLight,
  UserHairIconRegular,
  UserHairIconThin,
  UserHairBunsIconDefault,
  UserHairBunsIconLight,
  UserHairBunsIconRegular,
  UserHairBunsIconThin,
  UserHairLongIconDefault,
  UserHairLongIconLight,
  UserHairLongIconRegular,
  UserHairLongIconThin,
  UserHatTieIconDefault,
  UserHatTieIconLight,
  UserHatTieIconRegular,
  UserHatTieIconThin,
  UserHatTieMagnifyingGlassIconDefault,
  UserHatTieMagnifyingGlassIconLight,
  UserHatTieMagnifyingGlassIconRegular,
  UserHatTieMagnifyingGlassIconThin,
  UserHeadsetIconDefault,
  UserHeadsetIconLight,
  UserHeadsetIconRegular,
  UserHeadsetIconThin,
  UserHoodieIconDefault,
  UserHoodieIconLight,
  UserHoodieIconRegular,
  UserHoodieIconThin,
  UserInjuredIconDefault,
  UserInjuredIconLight,
  UserInjuredIconRegular,
  UserInjuredIconThin,
  UserKeyIconDefault,
  UserKeyIconLight,
  UserKeyIconRegular,
  UserKeyIconThin,
  UserLockIconDefault,
  UserLockIconLight,
  UserLockIconRegular,
  UserLockIconThin,
  UserMagnifyingGlassIconDefault,
  UserMagnifyingGlassIconLight,
  UserMagnifyingGlassIconRegular,
  UserMagnifyingGlassIconThin,
  UserMessageIconDefault,
  UserMessageIconLight,
  UserMessageIconRegular,
  UserMessageIconThin,
  UserMicrophoneIconDefault,
  UserMicrophoneIconLight,
  UserMicrophoneIconRegular,
  UserMicrophoneIconThin,
  UserMinusIconDefault,
  UserMinusIconLight,
  UserMinusIconRegular,
  UserMinusIconThin,
  UserMusicIconDefault,
  UserMusicIconLight,
  UserMusicIconRegular,
  UserMusicIconThin,
  UserNinjaIconDefault,
  UserNinjaIconLight,
  UserNinjaIconRegular,
  UserNinjaIconThin,
  UserNurseIconDefault,
  UserNurseIconLight,
  UserNurseIconRegular,
  UserNurseIconThin,
  UserNurseHairIconDefault,
  UserNurseHairIconLight,
  UserNurseHairIconRegular,
  UserNurseHairIconThin,
  UserNurseHairLongIconDefault,
  UserNurseHairLongIconLight,
  UserNurseHairLongIconRegular,
  UserNurseHairLongIconThin,
  UserPilotIconDefault,
  UserPilotIconLight,
  UserPilotIconRegular,
  UserPilotIconThin,
  UserPilotHairLongIconDefault,
  UserPilotHairLongIconLight,
  UserPilotHairLongIconRegular,
  UserPilotHairLongIconThin,
  UserPilotTieIconDefault,
  UserPilotTieIconLight,
  UserPilotTieIconRegular,
  UserPilotTieIconThin,
  UserPilotTieHairLongIconDefault,
  UserPilotTieHairLongIconLight,
  UserPilotTieHairLongIconRegular,
  UserPilotTieHairLongIconThin,
  UserPlusIconDefault,
  UserPlusIconLight,
  UserPlusIconRegular,
  UserPlusIconThin,
  UserPoliceIconDefault,
  UserPoliceIconLight,
  UserPoliceIconRegular,
  UserPoliceIconThin,
  UserPoliceHairLongIconDefault,
  UserPoliceHairLongIconLight,
  UserPoliceHairLongIconRegular,
  UserPoliceHairLongIconThin,
  UserPoliceTieIconDefault,
  UserPoliceTieIconLight,
  UserPoliceTieIconRegular,
  UserPoliceTieIconThin,
  UserPoliceTieHairLongIconDefault,
  UserPoliceTieHairLongIconLight,
  UserPoliceTieHairLongIconRegular,
  UserPoliceTieHairLongIconThin,
  UserQuestionIconDefault,
  UserQuestionIconLight,
  UserQuestionIconRegular,
  UserQuestionIconThin,
  UserRobotIconDefault,
  UserRobotIconLight,
  UserRobotIconRegular,
  UserRobotIconThin,
  UserRobotXmarksIconDefault,
  UserRobotXmarksIconLight,
  UserRobotXmarksIconRegular,
  UserRobotXmarksIconThin,
  UserSecretIconDefault,
  UserSecretIconLight,
  UserSecretIconRegular,
  UserSecretIconThin,
  UserShakespeareIconDefault,
  UserShakespeareIconLight,
  UserShakespeareIconRegular,
  UserShakespeareIconThin,
  UserShieldIconDefault,
  UserShieldIconLight,
  UserShieldIconRegular,
  UserShieldIconThin,
  UserSithIconDefault,
  UserSithIconLight,
  UserSithIconRegular,
  UserSithIconThin,
  UserTagIconDefault,
  UserTagIconLight,
  UserTagIconRegular,
  UserTagIconThin,
  UserTieIconDefault,
  UserTieIconLight,
  UserTieIconRegular,
  UserTieIconThin,
  UserTieHairIconDefault,
  UserTieHairIconLight,
  UserTieHairIconRegular,
  UserTieHairIconThin,
  UserTieHairLongIconDefault,
  UserTieHairLongIconLight,
  UserTieHairLongIconRegular,
  UserTieHairLongIconThin,
  UserTieHairMulletIconDefault,
  UserTieHairMulletIconLight,
  UserTieHairMulletIconRegular,
  UserTieHairMulletIconThin,
  UserTimesIconDefault,
  UserTimesIconLight,
  UserTimesIconRegular,
  UserTimesIconThin,
  UserUnlockIconDefault,
  UserUnlockIconLight,
  UserUnlockIconRegular,
  UserUnlockIconThin,
  UserViewfinderIconDefault,
  UserViewfinderIconLight,
  UserViewfinderIconRegular,
  UserViewfinderIconThin,
  UserVisorIconDefault,
  UserVisorIconLight,
  UserVisorIconRegular,
  UserVisorIconThin,
  UserVneckIconDefault,
  UserVneckIconLight,
  UserVneckIconRegular,
  UserVneckIconThin,
  UserVneckHairIconDefault,
  UserVneckHairIconLight,
  UserVneckHairIconRegular,
  UserVneckHairIconThin,
  UserVneckHairLongIconDefault,
  UserVneckHairLongIconLight,
  UserVneckHairLongIconRegular,
  UserVneckHairLongIconThin,
  UserVneckHairMulletIconDefault,
  UserVneckHairMulletIconLight,
  UserVneckHairMulletIconRegular,
  UserVneckHairMulletIconThin,
  UsersIconDefault,
  UsersIconLight,
  UsersIconRegular,
  UsersIconThin,
  UsersBetweenLinesIconDefault,
  UsersBetweenLinesIconLight,
  UsersBetweenLinesIconRegular,
  UsersBetweenLinesIconThin,
  UsersCogIconDefault,
  UsersCogIconLight,
  UsersCogIconRegular,
  UsersCogIconThin,
  UsersLineIconDefault,
  UsersLineIconLight,
  UsersLineIconRegular,
  UsersLineIconThin,
  UsersMedicalIconDefault,
  UsersMedicalIconLight,
  UsersMedicalIconRegular,
  UsersMedicalIconThin,
  UsersRaysIconDefault,
  UsersRaysIconLight,
  UsersRaysIconRegular,
  UsersRaysIconThin,
  UsersRectangleIconDefault,
  UsersRectangleIconLight,
  UsersRectangleIconRegular,
  UsersRectangleIconThin,
  UsersSlashIconDefault,
  UsersSlashIconLight,
  UsersSlashIconRegular,
  UsersSlashIconThin,
  UsersViewfinderIconDefault,
  UsersViewfinderIconLight,
  UsersViewfinderIconRegular,
  UsersViewfinderIconThin,
  UtensilsSlashIconDefault,
  UtensilsSlashIconLight,
  UtensilsSlashIconRegular,
  UtensilsSlashIconThin,
  UtilityCanIconDefault,
  UtilityCanIconLight,
  UtilityCanIconRegular,
  UtilityCanIconThin,
  UtilityPoleIconDefault,
  UtilityPoleIconLight,
  UtilityPoleIconRegular,
  UtilityPoleIconThin,
  UtilityPoleDoubleIconDefault,
  UtilityPoleDoubleIconLight,
  UtilityPoleDoubleIconRegular,
  UtilityPoleDoubleIconThin,
} from "../../../icons/static/duotone/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UVariants = {
  "light": UIconLight,
  "regular": UIconRegular,
  "thin": UIconThin,
};

export const UIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UVariants[variant as keyof typeof UVariants]
      ?? UVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UIcon instead. */
export { UIcon as U };

const UTurnVariants = {
  "default": UTurnIconDefault,
  "light": UTurnIconLight,
  "regular": UTurnIconRegular,
  "thin": UTurnIconThin,
};

export const UTurnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnVariants[variant as keyof typeof UTurnVariants]
      ?? UTurnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnIcon instead. */
export { UTurnIcon as UTurn };

const UTurnDownLeftVariants = {
  "default": UTurnDownLeftIconDefault,
  "light": UTurnDownLeftIconLight,
  "regular": UTurnDownLeftIconRegular,
  "thin": UTurnDownLeftIconThin,
};

export const UTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnDownLeftVariants[variant as keyof typeof UTurnDownLeftVariants]
      ?? UTurnDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnDownLeftIcon instead. */
export { UTurnDownLeftIcon as UTurnDownLeft };

const UTurnDownRightVariants = {
  "default": UTurnDownRightIconDefault,
  "light": UTurnDownRightIconLight,
  "regular": UTurnDownRightIconRegular,
  "thin": UTurnDownRightIconThin,
};

export const UTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnDownRightVariants[variant as keyof typeof UTurnDownRightVariants]
      ?? UTurnDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnDownRightIcon instead. */
export { UTurnDownRightIcon as UTurnDownRight };

const UTurnLeftUpVariants = {
  "default": UTurnLeftUpIconDefault,
  "light": UTurnLeftUpIconLight,
  "regular": UTurnLeftUpIconRegular,
  "thin": UTurnLeftUpIconThin,
};

export const UTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnLeftUpVariants[variant as keyof typeof UTurnLeftUpVariants]
      ?? UTurnLeftUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnLeftUpIcon instead. */
export { UTurnLeftUpIcon as UTurnLeftUp };

const UTurnRightDownVariants = {
  "default": UTurnRightDownIconDefault,
  "light": UTurnRightDownIconLight,
  "regular": UTurnRightDownIconRegular,
  "thin": UTurnRightDownIconThin,
};

export const UTurnRightDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnRightDownVariants[variant as keyof typeof UTurnRightDownVariants]
      ?? UTurnRightDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnRightDownIcon instead. */
export { UTurnRightDownIcon as UTurnRightDown };

const UTurnRightUpVariants = {
  "default": UTurnRightUpIconDefault,
  "light": UTurnRightUpIconLight,
  "regular": UTurnRightUpIconRegular,
  "thin": UTurnRightUpIconThin,
};

export const UTurnRightUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnRightUpVariants[variant as keyof typeof UTurnRightUpVariants]
      ?? UTurnRightUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnRightUpIcon instead. */
export { UTurnRightUpIcon as UTurnRightUp };

const UTurnUpLeftVariants = {
  "default": UTurnUpLeftIconDefault,
  "light": UTurnUpLeftIconLight,
  "regular": UTurnUpLeftIconRegular,
  "thin": UTurnUpLeftIconThin,
};

export const UTurnUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnUpLeftVariants[variant as keyof typeof UTurnUpLeftVariants]
      ?? UTurnUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnUpLeftIcon instead. */
export { UTurnUpLeftIcon as UTurnUpLeft };

const UTurnUpRightVariants = {
  "default": UTurnUpRightIconDefault,
  "light": UTurnUpRightIconLight,
  "regular": UTurnUpRightIconRegular,
  "thin": UTurnUpRightIconThin,
};

export const UTurnUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnUpRightVariants[variant as keyof typeof UTurnUpRightVariants]
      ?? UTurnUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnUpRightIcon instead. */
export { UTurnUpRightIcon as UTurnUpRight };

const UfoVariants = {
  "default": UfoIconDefault,
  "light": UfoIconLight,
  "regular": UfoIconRegular,
  "thin": UfoIconThin,
};

export const UfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UfoVariants[variant as keyof typeof UfoVariants]
      ?? UfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UfoIcon instead. */
export { UfoIcon as Ufo };

const UfoBeamVariants = {
  "default": UfoBeamIconDefault,
  "light": UfoBeamIconLight,
  "regular": UfoBeamIconRegular,
  "thin": UfoBeamIconThin,
};

export const UfoBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UfoBeamVariants[variant as keyof typeof UfoBeamVariants]
      ?? UfoBeamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UfoBeamIcon instead. */
export { UfoBeamIcon as UfoBeam };

const UmbrellaVariants = {
  "default": UmbrellaIconDefault,
  "light": UmbrellaIconLight,
  "regular": UmbrellaIconRegular,
  "thin": UmbrellaIconThin,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UmbrellaAltVariants = {
  "default": UmbrellaAltIconDefault,
  "light": UmbrellaAltIconLight,
  "regular": UmbrellaAltIconRegular,
  "thin": UmbrellaAltIconThin,
};

export const UmbrellaAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaAltVariants[variant as keyof typeof UmbrellaAltVariants]
      ?? UmbrellaAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaAltIcon instead. */
export { UmbrellaAltIcon as UmbrellaAlt };

const UmbrellaBeachVariants = {
  "default": UmbrellaBeachIconDefault,
  "light": UmbrellaBeachIconLight,
  "regular": UmbrellaBeachIconRegular,
  "thin": UmbrellaBeachIconThin,
};

export const UmbrellaBeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaBeachVariants[variant as keyof typeof UmbrellaBeachVariants]
      ?? UmbrellaBeachVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaBeachIcon instead. */
export { UmbrellaBeachIcon as UmbrellaBeach };

const UnderlineVariants = {
  "default": UnderlineIconDefault,
  "light": UnderlineIconLight,
  "regular": UnderlineIconRegular,
  "thin": UnderlineIconThin,
};

export const UnderlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnderlineVariants[variant as keyof typeof UnderlineVariants]
      ?? UnderlineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnderlineIcon instead. */
export { UnderlineIcon as Underline };

const UnicornVariants = {
  "default": UnicornIconDefault,
  "light": UnicornIconLight,
  "regular": UnicornIconRegular,
  "thin": UnicornIconThin,
};

export const UnicornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnicornVariants[variant as keyof typeof UnicornVariants]
      ?? UnicornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnicornIcon instead. */
export { UnicornIcon as Unicorn };

const UnicycleVariants = {
  "default": UnicycleIconDefault,
  "light": UnicycleIconLight,
  "regular": UnicycleIconRegular,
  "thin": UnicycleIconThin,
};

export const UnicycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnicycleVariants[variant as keyof typeof UnicycleVariants]
      ?? UnicycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnicycleIcon instead. */
export { UnicycleIcon as Unicycle };

const UniformMartialArtsVariants = {
  "default": UniformMartialArtsIconDefault,
  "light": UniformMartialArtsIconLight,
  "regular": UniformMartialArtsIconRegular,
  "thin": UniformMartialArtsIconThin,
};

export const UniformMartialArtsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniformMartialArtsVariants[variant as keyof typeof UniformMartialArtsVariants]
      ?? UniformMartialArtsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniformMartialArtsIcon instead. */
export { UniformMartialArtsIcon as UniformMartialArts };

const UnionVariants = {
  "light": UnionIconLight,
  "regular": UnionIconRegular,
  "thin": UnionIconThin,
};

export const UnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnionVariants[variant as keyof typeof UnionVariants]
      ?? UnionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnionIcon instead. */
export { UnionIcon as Union };

const UniversalAccessVariants = {
  "default": UniversalAccessIconDefault,
  "light": UniversalAccessIconLight,
  "regular": UniversalAccessIconRegular,
  "thin": UniversalAccessIconThin,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UnlockVariants = {
  "default": UnlockIconDefault,
  "light": UnlockIconLight,
  "regular": UnlockIconRegular,
  "thin": UnlockIconThin,
};

export const UnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnlockVariants[variant as keyof typeof UnlockVariants]
      ?? UnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnlockIcon instead. */
export { UnlockIcon as Unlock };

const UnlockAltVariants = {
  "default": UnlockAltIconDefault,
  "light": UnlockAltIconLight,
  "regular": UnlockAltIconRegular,
  "thin": UnlockAltIconThin,
};

export const UnlockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnlockAltVariants[variant as keyof typeof UnlockAltVariants]
      ?? UnlockAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnlockAltIcon instead. */
export { UnlockAltIcon as UnlockAlt };

const UpFromBracketVariants = {
  "default": UpFromBracketIconDefault,
  "light": UpFromBracketIconLight,
  "regular": UpFromBracketIconRegular,
  "thin": UpFromBracketIconThin,
};

export const UpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpFromBracketVariants[variant as keyof typeof UpFromBracketVariants]
      ?? UpFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpFromBracketIcon instead. */
export { UpFromBracketIcon as UpFromBracket };

const UpFromDottedLineVariants = {
  "default": UpFromDottedLineIconDefault,
  "light": UpFromDottedLineIconLight,
  "regular": UpFromDottedLineIconRegular,
  "thin": UpFromDottedLineIconThin,
};

export const UpFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpFromDottedLineVariants[variant as keyof typeof UpFromDottedLineVariants]
      ?? UpFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpFromDottedLineIcon instead. */
export { UpFromDottedLineIcon as UpFromDottedLine };

const UpLeftVariants = {
  "default": UpLeftIconDefault,
  "light": UpLeftIconLight,
  "regular": UpLeftIconRegular,
  "thin": UpLeftIconThin,
};

export const UpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpLeftVariants[variant as keyof typeof UpLeftVariants]
      ?? UpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpLeftIcon instead. */
export { UpLeftIcon as UpLeft };

const UpLongToLineVariants = {
  "default": UpLongToLineIconDefault,
  "light": UpLongToLineIconLight,
  "regular": UpLongToLineIconRegular,
  "thin": UpLongToLineIconThin,
};

export const UpLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpLongToLineVariants[variant as keyof typeof UpLongToLineVariants]
      ?? UpLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpLongToLineIcon instead. */
export { UpLongToLineIcon as UpLongToLine };

const UpRightVariants = {
  "default": UpRightIconDefault,
  "light": UpRightIconLight,
  "regular": UpRightIconRegular,
  "thin": UpRightIconThin,
};

export const UpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpRightVariants[variant as keyof typeof UpRightVariants]
      ?? UpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpRightIcon instead. */
export { UpRightIcon as UpRight };

const UpToBracketVariants = {
  "default": UpToBracketIconDefault,
  "light": UpToBracketIconLight,
  "regular": UpToBracketIconRegular,
  "thin": UpToBracketIconThin,
};

export const UpToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpToBracketVariants[variant as keyof typeof UpToBracketVariants]
      ?? UpToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpToBracketIcon instead. */
export { UpToBracketIcon as UpToBracket };

const UpToDottedLineVariants = {
  "default": UpToDottedLineIconDefault,
  "light": UpToDottedLineIconLight,
  "regular": UpToDottedLineIconRegular,
  "thin": UpToDottedLineIconThin,
};

export const UpToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UpToDottedLineVariants[variant as keyof typeof UpToDottedLineVariants]
      ?? UpToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UpToDottedLineIcon instead. */
export { UpToDottedLineIcon as UpToDottedLine };

const UploadVariants = {
  "default": UploadIconDefault,
  "light": UploadIconLight,
  "regular": UploadIconRegular,
  "thin": UploadIconThin,
};

export const UploadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UploadVariants[variant as keyof typeof UploadVariants]
      ?? UploadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UploadIcon instead. */
export { UploadIcon as Upload };

const UsbDriveVariants = {
  "default": UsbDriveIconDefault,
  "light": UsbDriveIconLight,
  "regular": UsbDriveIconRegular,
  "thin": UsbDriveIconThin,
};

export const UsbDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsbDriveVariants[variant as keyof typeof UsbDriveVariants]
      ?? UsbDriveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsbDriveIcon instead. */
export { UsbDriveIcon as UsbDrive };

const UserVariants = {
  "default": UserIconDefault,
  "light": UserIconLight,
  "regular": UserIconRegular,
  "thin": UserIconThin,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UserAlienVariants = {
  "default": UserAlienIconDefault,
  "light": UserAlienIconLight,
  "regular": UserAlienIconRegular,
  "thin": UserAlienIconThin,
};

export const UserAlienIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserAlienVariants[variant as keyof typeof UserAlienVariants]
      ?? UserAlienVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserAlienIcon instead. */
export { UserAlienIcon as UserAlien };

const UserAltSlashVariants = {
  "default": UserAltSlashIconDefault,
  "light": UserAltSlashIconLight,
  "regular": UserAltSlashIconRegular,
  "thin": UserAltSlashIconThin,
};

export const UserAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserAltSlashVariants[variant as keyof typeof UserAltSlashVariants]
      ?? UserAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserAltSlashIcon instead. */
export { UserAltSlashIcon as UserAltSlash };

const UserAstronautVariants = {
  "default": UserAstronautIconDefault,
  "light": UserAstronautIconLight,
  "regular": UserAstronautIconRegular,
  "thin": UserAstronautIconThin,
};

export const UserAstronautIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserAstronautVariants[variant as keyof typeof UserAstronautVariants]
      ?? UserAstronautVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserAstronautIcon instead. */
export { UserAstronautIcon as UserAstronaut };

const UserBeardVariants = {
  "default": UserBeardIconDefault,
  "light": UserBeardIconLight,
  "regular": UserBeardIconRegular,
  "thin": UserBeardIconThin,
};

export const UserBeardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserBeardVariants[variant as keyof typeof UserBeardVariants]
      ?? UserBeardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserBeardIcon instead. */
export { UserBeardIcon as UserBeard };

const UserBeardBoltVariants = {
  "default": UserBeardBoltIconDefault,
  "light": UserBeardBoltIconLight,
  "regular": UserBeardBoltIconRegular,
  "thin": UserBeardBoltIconThin,
};

export const UserBeardBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserBeardBoltVariants[variant as keyof typeof UserBeardBoltVariants]
      ?? UserBeardBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserBeardBoltIcon instead. */
export { UserBeardBoltIcon as UserBeardBolt };

const UserBountyHunterVariants = {
  "default": UserBountyHunterIconDefault,
  "light": UserBountyHunterIconLight,
  "regular": UserBountyHunterIconRegular,
  "thin": UserBountyHunterIconThin,
};

export const UserBountyHunterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserBountyHunterVariants[variant as keyof typeof UserBountyHunterVariants]
      ?? UserBountyHunterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserBountyHunterIcon instead. */
export { UserBountyHunterIcon as UserBountyHunter };

const UserCheckVariants = {
  "default": UserCheckIconDefault,
  "light": UserCheckIconLight,
  "regular": UserCheckIconRegular,
  "thin": UserCheckIconThin,
};

export const UserCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCheckVariants[variant as keyof typeof UserCheckVariants]
      ?? UserCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCheckIcon instead. */
export { UserCheckIcon as UserCheck };

const UserChefVariants = {
  "default": UserChefIconDefault,
  "light": UserChefIconLight,
  "regular": UserChefIconRegular,
  "thin": UserChefIconThin,
};

export const UserChefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserChefVariants[variant as keyof typeof UserChefVariants]
      ?? UserChefVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserChefIcon instead. */
export { UserChefIcon as UserChef };

const UserChefHairLongVariants = {
  "default": UserChefHairLongIconDefault,
  "light": UserChefHairLongIconLight,
  "regular": UserChefHairLongIconRegular,
  "thin": UserChefHairLongIconThin,
};

export const UserChefHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserChefHairLongVariants[variant as keyof typeof UserChefHairLongVariants]
      ?? UserChefHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserChefHairLongIcon instead. */
export { UserChefHairLongIcon as UserChefHairLong };

const UserCircleMinusVariants = {
  "default": UserCircleMinusIconDefault,
  "light": UserCircleMinusIconLight,
  "regular": UserCircleMinusIconRegular,
  "thin": UserCircleMinusIconThin,
};

export const UserCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCircleMinusVariants[variant as keyof typeof UserCircleMinusVariants]
      ?? UserCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCircleMinusIcon instead. */
export { UserCircleMinusIcon as UserCircleMinus };

const UserCirclePlusVariants = {
  "default": UserCirclePlusIconDefault,
  "light": UserCirclePlusIconLight,
  "regular": UserCirclePlusIconRegular,
  "thin": UserCirclePlusIconThin,
};

export const UserCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCirclePlusVariants[variant as keyof typeof UserCirclePlusVariants]
      ?? UserCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCirclePlusIcon instead. */
export { UserCirclePlusIcon as UserCirclePlus };

const UserClockVariants = {
  "default": UserClockIconDefault,
  "light": UserClockIconLight,
  "regular": UserClockIconRegular,
  "thin": UserClockIconThin,
};

export const UserClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserClockVariants[variant as keyof typeof UserClockVariants]
      ?? UserClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserClockIcon instead. */
export { UserClockIcon as UserClock };

const UserCogVariants = {
  "default": UserCogIconDefault,
  "light": UserCogIconLight,
  "regular": UserCogIconRegular,
  "thin": UserCogIconThin,
};

export const UserCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCogVariants[variant as keyof typeof UserCogVariants]
      ?? UserCogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCogIcon instead. */
export { UserCogIcon as UserCog };

const UserConstructionVariants = {
  "default": UserConstructionIconDefault,
  "light": UserConstructionIconLight,
  "regular": UserConstructionIconRegular,
  "thin": UserConstructionIconThin,
};

export const UserConstructionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserConstructionVariants[variant as keyof typeof UserConstructionVariants]
      ?? UserConstructionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserConstructionIcon instead. */
export { UserConstructionIcon as UserConstruction };

const UserCowboyVariants = {
  "default": UserCowboyIconDefault,
  "light": UserCowboyIconLight,
  "regular": UserCowboyIconRegular,
  "thin": UserCowboyIconThin,
};

export const UserCowboyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCowboyVariants[variant as keyof typeof UserCowboyVariants]
      ?? UserCowboyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCowboyIcon instead. */
export { UserCowboyIcon as UserCowboy };

const UserCrownVariants = {
  "default": UserCrownIconDefault,
  "light": UserCrownIconLight,
  "regular": UserCrownIconRegular,
  "thin": UserCrownIconThin,
};

export const UserCrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCrownVariants[variant as keyof typeof UserCrownVariants]
      ?? UserCrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCrownIcon instead. */
export { UserCrownIcon as UserCrown };

const UserDashedVariants = {
  "default": UserDashedIconDefault,
  "light": UserDashedIconLight,
  "regular": UserDashedIconRegular,
  "thin": UserDashedIconThin,
};

export const UserDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDashedVariants[variant as keyof typeof UserDashedVariants]
      ?? UserDashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDashedIcon instead. */
export { UserDashedIcon as UserDashed };

const UserDoctorVariants = {
  "default": UserDoctorIconDefault,
  "light": UserDoctorIconLight,
  "regular": UserDoctorIconRegular,
  "thin": UserDoctorIconThin,
};

export const UserDoctorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDoctorVariants[variant as keyof typeof UserDoctorVariants]
      ?? UserDoctorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDoctorIcon instead. */
export { UserDoctorIcon as UserDoctor };

const UserDoctorHairVariants = {
  "default": UserDoctorHairIconDefault,
  "light": UserDoctorHairIconLight,
  "regular": UserDoctorHairIconRegular,
  "thin": UserDoctorHairIconThin,
};

export const UserDoctorHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDoctorHairVariants[variant as keyof typeof UserDoctorHairVariants]
      ?? UserDoctorHairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDoctorHairIcon instead. */
export { UserDoctorHairIcon as UserDoctorHair };

const UserDoctorHairLongVariants = {
  "default": UserDoctorHairLongIconDefault,
  "light": UserDoctorHairLongIconLight,
  "regular": UserDoctorHairLongIconRegular,
  "thin": UserDoctorHairLongIconThin,
};

export const UserDoctorHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDoctorHairLongVariants[variant as keyof typeof UserDoctorHairLongVariants]
      ?? UserDoctorHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDoctorHairLongIcon instead. */
export { UserDoctorHairLongIcon as UserDoctorHairLong };

const UserDoctorHairMulletVariants = {
  "default": UserDoctorHairMulletIconDefault,
  "light": UserDoctorHairMulletIconLight,
  "regular": UserDoctorHairMulletIconRegular,
  "thin": UserDoctorHairMulletIconThin,
};

export const UserDoctorHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDoctorHairMulletVariants[variant as keyof typeof UserDoctorHairMulletVariants]
      ?? UserDoctorHairMulletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDoctorHairMulletIcon instead. */
export { UserDoctorHairMulletIcon as UserDoctorHairMullet };

const UserDoctorMessageVariants = {
  "default": UserDoctorMessageIconDefault,
  "light": UserDoctorMessageIconLight,
  "regular": UserDoctorMessageIconRegular,
  "thin": UserDoctorMessageIconThin,
};

export const UserDoctorMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserDoctorMessageVariants[variant as keyof typeof UserDoctorMessageVariants]
      ?? UserDoctorMessageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserDoctorMessageIcon instead. */
export { UserDoctorMessageIcon as UserDoctorMessage };

const UserEditVariants = {
  "default": UserEditIconDefault,
  "light": UserEditIconLight,
  "regular": UserEditIconRegular,
  "thin": UserEditIconThin,
};

export const UserEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserEditVariants[variant as keyof typeof UserEditVariants]
      ?? UserEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserEditIcon instead. */
export { UserEditIcon as UserEdit };

const UserFriendsVariants = {
  "default": UserFriendsIconDefault,
  "light": UserFriendsIconLight,
  "regular": UserFriendsIconRegular,
  "thin": UserFriendsIconThin,
};

export const UserFriendsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserFriendsVariants[variant as keyof typeof UserFriendsVariants]
      ?? UserFriendsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserFriendsIcon instead. */
export { UserFriendsIcon as UserFriends };

const UserGraduateVariants = {
  "default": UserGraduateIconDefault,
  "light": UserGraduateIconLight,
  "regular": UserGraduateIconRegular,
  "thin": UserGraduateIconThin,
};

export const UserGraduateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserGraduateVariants[variant as keyof typeof UserGraduateVariants]
      ?? UserGraduateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserGraduateIcon instead. */
export { UserGraduateIcon as UserGraduate };

const UserGroupCrownVariants = {
  "default": UserGroupCrownIconDefault,
  "light": UserGroupCrownIconLight,
  "regular": UserGroupCrownIconRegular,
  "thin": UserGroupCrownIconThin,
};

export const UserGroupCrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserGroupCrownVariants[variant as keyof typeof UserGroupCrownVariants]
      ?? UserGroupCrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserGroupCrownIcon instead. */
export { UserGroupCrownIcon as UserGroupCrown };

const UserGroupSimpleVariants = {
  "default": UserGroupSimpleIconDefault,
  "light": UserGroupSimpleIconLight,
  "regular": UserGroupSimpleIconRegular,
  "thin": UserGroupSimpleIconThin,
};

export const UserGroupSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserGroupSimpleVariants[variant as keyof typeof UserGroupSimpleVariants]
      ?? UserGroupSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserGroupSimpleIcon instead. */
export { UserGroupSimpleIcon as UserGroupSimple };

const UserHairVariants = {
  "default": UserHairIconDefault,
  "light": UserHairIconLight,
  "regular": UserHairIconRegular,
  "thin": UserHairIconThin,
};

export const UserHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHairVariants[variant as keyof typeof UserHairVariants]
      ?? UserHairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHairIcon instead. */
export { UserHairIcon as UserHair };

const UserHairBunsVariants = {
  "default": UserHairBunsIconDefault,
  "light": UserHairBunsIconLight,
  "regular": UserHairBunsIconRegular,
  "thin": UserHairBunsIconThin,
};

export const UserHairBunsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHairBunsVariants[variant as keyof typeof UserHairBunsVariants]
      ?? UserHairBunsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHairBunsIcon instead. */
export { UserHairBunsIcon as UserHairBuns };

const UserHairLongVariants = {
  "default": UserHairLongIconDefault,
  "light": UserHairLongIconLight,
  "regular": UserHairLongIconRegular,
  "thin": UserHairLongIconThin,
};

export const UserHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHairLongVariants[variant as keyof typeof UserHairLongVariants]
      ?? UserHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHairLongIcon instead. */
export { UserHairLongIcon as UserHairLong };

const UserHatTieVariants = {
  "default": UserHatTieIconDefault,
  "light": UserHatTieIconLight,
  "regular": UserHatTieIconRegular,
  "thin": UserHatTieIconThin,
};

export const UserHatTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHatTieVariants[variant as keyof typeof UserHatTieVariants]
      ?? UserHatTieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHatTieIcon instead. */
export { UserHatTieIcon as UserHatTie };

const UserHatTieMagnifyingGlassVariants = {
  "default": UserHatTieMagnifyingGlassIconDefault,
  "light": UserHatTieMagnifyingGlassIconLight,
  "regular": UserHatTieMagnifyingGlassIconRegular,
  "thin": UserHatTieMagnifyingGlassIconThin,
};

export const UserHatTieMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHatTieMagnifyingGlassVariants[variant as keyof typeof UserHatTieMagnifyingGlassVariants]
      ?? UserHatTieMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHatTieMagnifyingGlassIcon instead. */
export { UserHatTieMagnifyingGlassIcon as UserHatTieMagnifyingGlass };

const UserHeadsetVariants = {
  "default": UserHeadsetIconDefault,
  "light": UserHeadsetIconLight,
  "regular": UserHeadsetIconRegular,
  "thin": UserHeadsetIconThin,
};

export const UserHeadsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHeadsetVariants[variant as keyof typeof UserHeadsetVariants]
      ?? UserHeadsetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHeadsetIcon instead. */
export { UserHeadsetIcon as UserHeadset };

const UserHoodieVariants = {
  "default": UserHoodieIconDefault,
  "light": UserHoodieIconLight,
  "regular": UserHoodieIconRegular,
  "thin": UserHoodieIconThin,
};

export const UserHoodieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserHoodieVariants[variant as keyof typeof UserHoodieVariants]
      ?? UserHoodieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserHoodieIcon instead. */
export { UserHoodieIcon as UserHoodie };

const UserInjuredVariants = {
  "default": UserInjuredIconDefault,
  "light": UserInjuredIconLight,
  "regular": UserInjuredIconRegular,
  "thin": UserInjuredIconThin,
};

export const UserInjuredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserInjuredVariants[variant as keyof typeof UserInjuredVariants]
      ?? UserInjuredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserInjuredIcon instead. */
export { UserInjuredIcon as UserInjured };

const UserKeyVariants = {
  "default": UserKeyIconDefault,
  "light": UserKeyIconLight,
  "regular": UserKeyIconRegular,
  "thin": UserKeyIconThin,
};

export const UserKeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserKeyVariants[variant as keyof typeof UserKeyVariants]
      ?? UserKeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserKeyIcon instead. */
export { UserKeyIcon as UserKey };

const UserLockVariants = {
  "default": UserLockIconDefault,
  "light": UserLockIconLight,
  "regular": UserLockIconRegular,
  "thin": UserLockIconThin,
};

export const UserLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserLockVariants[variant as keyof typeof UserLockVariants]
      ?? UserLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserLockIcon instead. */
export { UserLockIcon as UserLock };

const UserMagnifyingGlassVariants = {
  "default": UserMagnifyingGlassIconDefault,
  "light": UserMagnifyingGlassIconLight,
  "regular": UserMagnifyingGlassIconRegular,
  "thin": UserMagnifyingGlassIconThin,
};

export const UserMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMagnifyingGlassVariants[variant as keyof typeof UserMagnifyingGlassVariants]
      ?? UserMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMagnifyingGlassIcon instead. */
export { UserMagnifyingGlassIcon as UserMagnifyingGlass };

const UserMessageVariants = {
  "default": UserMessageIconDefault,
  "light": UserMessageIconLight,
  "regular": UserMessageIconRegular,
  "thin": UserMessageIconThin,
};

export const UserMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMessageVariants[variant as keyof typeof UserMessageVariants]
      ?? UserMessageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMessageIcon instead. */
export { UserMessageIcon as UserMessage };

const UserMicrophoneVariants = {
  "default": UserMicrophoneIconDefault,
  "light": UserMicrophoneIconLight,
  "regular": UserMicrophoneIconRegular,
  "thin": UserMicrophoneIconThin,
};

export const UserMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMicrophoneVariants[variant as keyof typeof UserMicrophoneVariants]
      ?? UserMicrophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMicrophoneIcon instead. */
export { UserMicrophoneIcon as UserMicrophone };

const UserMinusVariants = {
  "default": UserMinusIconDefault,
  "light": UserMinusIconLight,
  "regular": UserMinusIconRegular,
  "thin": UserMinusIconThin,
};

export const UserMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMinusVariants[variant as keyof typeof UserMinusVariants]
      ?? UserMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMinusIcon instead. */
export { UserMinusIcon as UserMinus };

const UserMusicVariants = {
  "default": UserMusicIconDefault,
  "light": UserMusicIconLight,
  "regular": UserMusicIconRegular,
  "thin": UserMusicIconThin,
};

export const UserMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMusicVariants[variant as keyof typeof UserMusicVariants]
      ?? UserMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMusicIcon instead. */
export { UserMusicIcon as UserMusic };

const UserNinjaVariants = {
  "default": UserNinjaIconDefault,
  "light": UserNinjaIconLight,
  "regular": UserNinjaIconRegular,
  "thin": UserNinjaIconThin,
};

export const UserNinjaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserNinjaVariants[variant as keyof typeof UserNinjaVariants]
      ?? UserNinjaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserNinjaIcon instead. */
export { UserNinjaIcon as UserNinja };

const UserNurseVariants = {
  "default": UserNurseIconDefault,
  "light": UserNurseIconLight,
  "regular": UserNurseIconRegular,
  "thin": UserNurseIconThin,
};

export const UserNurseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserNurseVariants[variant as keyof typeof UserNurseVariants]
      ?? UserNurseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserNurseIcon instead. */
export { UserNurseIcon as UserNurse };

const UserNurseHairVariants = {
  "default": UserNurseHairIconDefault,
  "light": UserNurseHairIconLight,
  "regular": UserNurseHairIconRegular,
  "thin": UserNurseHairIconThin,
};

export const UserNurseHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserNurseHairVariants[variant as keyof typeof UserNurseHairVariants]
      ?? UserNurseHairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserNurseHairIcon instead. */
export { UserNurseHairIcon as UserNurseHair };

const UserNurseHairLongVariants = {
  "default": UserNurseHairLongIconDefault,
  "light": UserNurseHairLongIconLight,
  "regular": UserNurseHairLongIconRegular,
  "thin": UserNurseHairLongIconThin,
};

export const UserNurseHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserNurseHairLongVariants[variant as keyof typeof UserNurseHairLongVariants]
      ?? UserNurseHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserNurseHairLongIcon instead. */
export { UserNurseHairLongIcon as UserNurseHairLong };

const UserPilotVariants = {
  "default": UserPilotIconDefault,
  "light": UserPilotIconLight,
  "regular": UserPilotIconRegular,
  "thin": UserPilotIconThin,
};

export const UserPilotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPilotVariants[variant as keyof typeof UserPilotVariants]
      ?? UserPilotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPilotIcon instead. */
export { UserPilotIcon as UserPilot };

const UserPilotHairLongVariants = {
  "default": UserPilotHairLongIconDefault,
  "light": UserPilotHairLongIconLight,
  "regular": UserPilotHairLongIconRegular,
  "thin": UserPilotHairLongIconThin,
};

export const UserPilotHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPilotHairLongVariants[variant as keyof typeof UserPilotHairLongVariants]
      ?? UserPilotHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPilotHairLongIcon instead. */
export { UserPilotHairLongIcon as UserPilotHairLong };

const UserPilotTieVariants = {
  "default": UserPilotTieIconDefault,
  "light": UserPilotTieIconLight,
  "regular": UserPilotTieIconRegular,
  "thin": UserPilotTieIconThin,
};

export const UserPilotTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPilotTieVariants[variant as keyof typeof UserPilotTieVariants]
      ?? UserPilotTieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPilotTieIcon instead. */
export { UserPilotTieIcon as UserPilotTie };

const UserPilotTieHairLongVariants = {
  "default": UserPilotTieHairLongIconDefault,
  "light": UserPilotTieHairLongIconLight,
  "regular": UserPilotTieHairLongIconRegular,
  "thin": UserPilotTieHairLongIconThin,
};

export const UserPilotTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPilotTieHairLongVariants[variant as keyof typeof UserPilotTieHairLongVariants]
      ?? UserPilotTieHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPilotTieHairLongIcon instead. */
export { UserPilotTieHairLongIcon as UserPilotTieHairLong };

const UserPlusVariants = {
  "default": UserPlusIconDefault,
  "light": UserPlusIconLight,
  "regular": UserPlusIconRegular,
  "thin": UserPlusIconThin,
};

export const UserPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPlusVariants[variant as keyof typeof UserPlusVariants]
      ?? UserPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPlusIcon instead. */
export { UserPlusIcon as UserPlus };

const UserPoliceVariants = {
  "default": UserPoliceIconDefault,
  "light": UserPoliceIconLight,
  "regular": UserPoliceIconRegular,
  "thin": UserPoliceIconThin,
};

export const UserPoliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPoliceVariants[variant as keyof typeof UserPoliceVariants]
      ?? UserPoliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPoliceIcon instead. */
export { UserPoliceIcon as UserPolice };

const UserPoliceHairLongVariants = {
  "default": UserPoliceHairLongIconDefault,
  "light": UserPoliceHairLongIconLight,
  "regular": UserPoliceHairLongIconRegular,
  "thin": UserPoliceHairLongIconThin,
};

export const UserPoliceHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPoliceHairLongVariants[variant as keyof typeof UserPoliceHairLongVariants]
      ?? UserPoliceHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPoliceHairLongIcon instead. */
export { UserPoliceHairLongIcon as UserPoliceHairLong };

const UserPoliceTieVariants = {
  "default": UserPoliceTieIconDefault,
  "light": UserPoliceTieIconLight,
  "regular": UserPoliceTieIconRegular,
  "thin": UserPoliceTieIconThin,
};

export const UserPoliceTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPoliceTieVariants[variant as keyof typeof UserPoliceTieVariants]
      ?? UserPoliceTieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPoliceTieIcon instead. */
export { UserPoliceTieIcon as UserPoliceTie };

const UserPoliceTieHairLongVariants = {
  "default": UserPoliceTieHairLongIconDefault,
  "light": UserPoliceTieHairLongIconLight,
  "regular": UserPoliceTieHairLongIconRegular,
  "thin": UserPoliceTieHairLongIconThin,
};

export const UserPoliceTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPoliceTieHairLongVariants[variant as keyof typeof UserPoliceTieHairLongVariants]
      ?? UserPoliceTieHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPoliceTieHairLongIcon instead. */
export { UserPoliceTieHairLongIcon as UserPoliceTieHairLong };

const UserQuestionVariants = {
  "default": UserQuestionIconDefault,
  "light": UserQuestionIconLight,
  "regular": UserQuestionIconRegular,
  "thin": UserQuestionIconThin,
};

export const UserQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserQuestionVariants[variant as keyof typeof UserQuestionVariants]
      ?? UserQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserQuestionIcon instead. */
export { UserQuestionIcon as UserQuestion };

const UserRobotVariants = {
  "default": UserRobotIconDefault,
  "light": UserRobotIconLight,
  "regular": UserRobotIconRegular,
  "thin": UserRobotIconThin,
};

export const UserRobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserRobotVariants[variant as keyof typeof UserRobotVariants]
      ?? UserRobotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserRobotIcon instead. */
export { UserRobotIcon as UserRobot };

const UserRobotXmarksVariants = {
  "default": UserRobotXmarksIconDefault,
  "light": UserRobotXmarksIconLight,
  "regular": UserRobotXmarksIconRegular,
  "thin": UserRobotXmarksIconThin,
};

export const UserRobotXmarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserRobotXmarksVariants[variant as keyof typeof UserRobotXmarksVariants]
      ?? UserRobotXmarksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserRobotXmarksIcon instead. */
export { UserRobotXmarksIcon as UserRobotXmarks };

const UserSecretVariants = {
  "default": UserSecretIconDefault,
  "light": UserSecretIconLight,
  "regular": UserSecretIconRegular,
  "thin": UserSecretIconThin,
};

export const UserSecretIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserSecretVariants[variant as keyof typeof UserSecretVariants]
      ?? UserSecretVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserSecretIcon instead. */
export { UserSecretIcon as UserSecret };

const UserShakespeareVariants = {
  "default": UserShakespeareIconDefault,
  "light": UserShakespeareIconLight,
  "regular": UserShakespeareIconRegular,
  "thin": UserShakespeareIconThin,
};

export const UserShakespeareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserShakespeareVariants[variant as keyof typeof UserShakespeareVariants]
      ?? UserShakespeareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserShakespeareIcon instead. */
export { UserShakespeareIcon as UserShakespeare };

const UserShieldVariants = {
  "default": UserShieldIconDefault,
  "light": UserShieldIconLight,
  "regular": UserShieldIconRegular,
  "thin": UserShieldIconThin,
};

export const UserShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserShieldVariants[variant as keyof typeof UserShieldVariants]
      ?? UserShieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserShieldIcon instead. */
export { UserShieldIcon as UserShield };

const UserSithVariants = {
  "default": UserSithIconDefault,
  "light": UserSithIconLight,
  "regular": UserSithIconRegular,
  "thin": UserSithIconThin,
};

export const UserSithIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserSithVariants[variant as keyof typeof UserSithVariants]
      ?? UserSithVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserSithIcon instead. */
export { UserSithIcon as UserSith };

const UserTagVariants = {
  "default": UserTagIconDefault,
  "light": UserTagIconLight,
  "regular": UserTagIconRegular,
  "thin": UserTagIconThin,
};

export const UserTagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTagVariants[variant as keyof typeof UserTagVariants]
      ?? UserTagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTagIcon instead. */
export { UserTagIcon as UserTag };

const UserTieVariants = {
  "default": UserTieIconDefault,
  "light": UserTieIconLight,
  "regular": UserTieIconRegular,
  "thin": UserTieIconThin,
};

export const UserTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTieVariants[variant as keyof typeof UserTieVariants]
      ?? UserTieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTieIcon instead. */
export { UserTieIcon as UserTie };

const UserTieHairVariants = {
  "default": UserTieHairIconDefault,
  "light": UserTieHairIconLight,
  "regular": UserTieHairIconRegular,
  "thin": UserTieHairIconThin,
};

export const UserTieHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTieHairVariants[variant as keyof typeof UserTieHairVariants]
      ?? UserTieHairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTieHairIcon instead. */
export { UserTieHairIcon as UserTieHair };

const UserTieHairLongVariants = {
  "default": UserTieHairLongIconDefault,
  "light": UserTieHairLongIconLight,
  "regular": UserTieHairLongIconRegular,
  "thin": UserTieHairLongIconThin,
};

export const UserTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTieHairLongVariants[variant as keyof typeof UserTieHairLongVariants]
      ?? UserTieHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTieHairLongIcon instead. */
export { UserTieHairLongIcon as UserTieHairLong };

const UserTieHairMulletVariants = {
  "default": UserTieHairMulletIconDefault,
  "light": UserTieHairMulletIconLight,
  "regular": UserTieHairMulletIconRegular,
  "thin": UserTieHairMulletIconThin,
};

export const UserTieHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTieHairMulletVariants[variant as keyof typeof UserTieHairMulletVariants]
      ?? UserTieHairMulletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTieHairMulletIcon instead. */
export { UserTieHairMulletIcon as UserTieHairMullet };

const UserTimesVariants = {
  "default": UserTimesIconDefault,
  "light": UserTimesIconLight,
  "regular": UserTimesIconRegular,
  "thin": UserTimesIconThin,
};

export const UserTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTimesVariants[variant as keyof typeof UserTimesVariants]
      ?? UserTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTimesIcon instead. */
export { UserTimesIcon as UserTimes };

const UserUnlockVariants = {
  "default": UserUnlockIconDefault,
  "light": UserUnlockIconLight,
  "regular": UserUnlockIconRegular,
  "thin": UserUnlockIconThin,
};

export const UserUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserUnlockVariants[variant as keyof typeof UserUnlockVariants]
      ?? UserUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserUnlockIcon instead. */
export { UserUnlockIcon as UserUnlock };

const UserViewfinderVariants = {
  "default": UserViewfinderIconDefault,
  "light": UserViewfinderIconLight,
  "regular": UserViewfinderIconRegular,
  "thin": UserViewfinderIconThin,
};

export const UserViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserViewfinderVariants[variant as keyof typeof UserViewfinderVariants]
      ?? UserViewfinderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserViewfinderIcon instead. */
export { UserViewfinderIcon as UserViewfinder };

const UserVisorVariants = {
  "default": UserVisorIconDefault,
  "light": UserVisorIconLight,
  "regular": UserVisorIconRegular,
  "thin": UserVisorIconThin,
};

export const UserVisorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVisorVariants[variant as keyof typeof UserVisorVariants]
      ?? UserVisorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserVisorIcon instead. */
export { UserVisorIcon as UserVisor };

const UserVneckVariants = {
  "default": UserVneckIconDefault,
  "light": UserVneckIconLight,
  "regular": UserVneckIconRegular,
  "thin": UserVneckIconThin,
};

export const UserVneckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVneckVariants[variant as keyof typeof UserVneckVariants]
      ?? UserVneckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserVneckIcon instead. */
export { UserVneckIcon as UserVneck };

const UserVneckHairVariants = {
  "default": UserVneckHairIconDefault,
  "light": UserVneckHairIconLight,
  "regular": UserVneckHairIconRegular,
  "thin": UserVneckHairIconThin,
};

export const UserVneckHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVneckHairVariants[variant as keyof typeof UserVneckHairVariants]
      ?? UserVneckHairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserVneckHairIcon instead. */
export { UserVneckHairIcon as UserVneckHair };

const UserVneckHairLongVariants = {
  "default": UserVneckHairLongIconDefault,
  "light": UserVneckHairLongIconLight,
  "regular": UserVneckHairLongIconRegular,
  "thin": UserVneckHairLongIconThin,
};

export const UserVneckHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVneckHairLongVariants[variant as keyof typeof UserVneckHairLongVariants]
      ?? UserVneckHairLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserVneckHairLongIcon instead. */
export { UserVneckHairLongIcon as UserVneckHairLong };

const UserVneckHairMulletVariants = {
  "default": UserVneckHairMulletIconDefault,
  "light": UserVneckHairMulletIconLight,
  "regular": UserVneckHairMulletIconRegular,
  "thin": UserVneckHairMulletIconThin,
};

export const UserVneckHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVneckHairMulletVariants[variant as keyof typeof UserVneckHairMulletVariants]
      ?? UserVneckHairMulletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserVneckHairMulletIcon instead. */
export { UserVneckHairMulletIcon as UserVneckHairMullet };

const UsersVariants = {
  "default": UsersIconDefault,
  "light": UsersIconLight,
  "regular": UsersIconRegular,
  "thin": UsersIconThin,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };

const UsersBetweenLinesVariants = {
  "default": UsersBetweenLinesIconDefault,
  "light": UsersBetweenLinesIconLight,
  "regular": UsersBetweenLinesIconRegular,
  "thin": UsersBetweenLinesIconThin,
};

export const UsersBetweenLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersBetweenLinesVariants[variant as keyof typeof UsersBetweenLinesVariants]
      ?? UsersBetweenLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersBetweenLinesIcon instead. */
export { UsersBetweenLinesIcon as UsersBetweenLines };

const UsersCogVariants = {
  "default": UsersCogIconDefault,
  "light": UsersCogIconLight,
  "regular": UsersCogIconRegular,
  "thin": UsersCogIconThin,
};

export const UsersCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersCogVariants[variant as keyof typeof UsersCogVariants]
      ?? UsersCogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersCogIcon instead. */
export { UsersCogIcon as UsersCog };

const UsersLineVariants = {
  "default": UsersLineIconDefault,
  "light": UsersLineIconLight,
  "regular": UsersLineIconRegular,
  "thin": UsersLineIconThin,
};

export const UsersLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersLineVariants[variant as keyof typeof UsersLineVariants]
      ?? UsersLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersLineIcon instead. */
export { UsersLineIcon as UsersLine };

const UsersMedicalVariants = {
  "default": UsersMedicalIconDefault,
  "light": UsersMedicalIconLight,
  "regular": UsersMedicalIconRegular,
  "thin": UsersMedicalIconThin,
};

export const UsersMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersMedicalVariants[variant as keyof typeof UsersMedicalVariants]
      ?? UsersMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersMedicalIcon instead. */
export { UsersMedicalIcon as UsersMedical };

const UsersRaysVariants = {
  "default": UsersRaysIconDefault,
  "light": UsersRaysIconLight,
  "regular": UsersRaysIconRegular,
  "thin": UsersRaysIconThin,
};

export const UsersRaysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersRaysVariants[variant as keyof typeof UsersRaysVariants]
      ?? UsersRaysVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersRaysIcon instead. */
export { UsersRaysIcon as UsersRays };

const UsersRectangleVariants = {
  "default": UsersRectangleIconDefault,
  "light": UsersRectangleIconLight,
  "regular": UsersRectangleIconRegular,
  "thin": UsersRectangleIconThin,
};

export const UsersRectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersRectangleVariants[variant as keyof typeof UsersRectangleVariants]
      ?? UsersRectangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersRectangleIcon instead. */
export { UsersRectangleIcon as UsersRectangle };

const UsersSlashVariants = {
  "default": UsersSlashIconDefault,
  "light": UsersSlashIconLight,
  "regular": UsersSlashIconRegular,
  "thin": UsersSlashIconThin,
};

export const UsersSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersSlashVariants[variant as keyof typeof UsersSlashVariants]
      ?? UsersSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersSlashIcon instead. */
export { UsersSlashIcon as UsersSlash };

const UsersViewfinderVariants = {
  "default": UsersViewfinderIconDefault,
  "light": UsersViewfinderIconLight,
  "regular": UsersViewfinderIconRegular,
  "thin": UsersViewfinderIconThin,
};

export const UsersViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersViewfinderVariants[variant as keyof typeof UsersViewfinderVariants]
      ?? UsersViewfinderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersViewfinderIcon instead. */
export { UsersViewfinderIcon as UsersViewfinder };

const UtensilsSlashVariants = {
  "default": UtensilsSlashIconDefault,
  "light": UtensilsSlashIconLight,
  "regular": UtensilsSlashIconRegular,
  "thin": UtensilsSlashIconThin,
};

export const UtensilsSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UtensilsSlashVariants[variant as keyof typeof UtensilsSlashVariants]
      ?? UtensilsSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UtensilsSlashIcon instead. */
export { UtensilsSlashIcon as UtensilsSlash };

const UtilityCanVariants = {
  "default": UtilityCanIconDefault,
  "light": UtilityCanIconLight,
  "regular": UtilityCanIconRegular,
  "thin": UtilityCanIconThin,
};

export const UtilityCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UtilityCanVariants[variant as keyof typeof UtilityCanVariants]
      ?? UtilityCanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UtilityCanIcon instead. */
export { UtilityCanIcon as UtilityCan };

const UtilityPoleVariants = {
  "default": UtilityPoleIconDefault,
  "light": UtilityPoleIconLight,
  "regular": UtilityPoleIconRegular,
  "thin": UtilityPoleIconThin,
};

export const UtilityPoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UtilityPoleVariants[variant as keyof typeof UtilityPoleVariants]
      ?? UtilityPoleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UtilityPoleIcon instead. */
export { UtilityPoleIcon as UtilityPole };

const UtilityPoleDoubleVariants = {
  "default": UtilityPoleDoubleIconDefault,
  "light": UtilityPoleDoubleIconLight,
  "regular": UtilityPoleDoubleIconRegular,
  "thin": UtilityPoleDoubleIconThin,
};

export const UtilityPoleDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UtilityPoleDoubleVariants[variant as keyof typeof UtilityPoleDoubleVariants]
      ?? UtilityPoleDoubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UtilityPoleDoubleIcon instead. */
export { UtilityPoleDoubleIcon as UtilityPoleDouble };
