import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UIconLight,
  UIconRegular,
  UIconSolid,
  UIconThin,
  UTurnIconLight,
  UTurnIconRegular,
  UTurnIconSolid,
  UTurnIconThin,
  UTurnDownLeftIconLight,
  UTurnDownLeftIconRegular,
  UTurnDownLeftIconSolid,
  UTurnDownLeftIconThin,
  UTurnDownRightIconLight,
  UTurnDownRightIconRegular,
  UTurnDownRightIconSolid,
  UTurnDownRightIconThin,
  UTurnLeftUpIconLight,
  UTurnLeftUpIconRegular,
  UTurnLeftUpIconSolid,
  UTurnLeftUpIconThin,
  UTurnRightDownIconLight,
  UTurnRightDownIconRegular,
  UTurnRightDownIconSolid,
  UTurnRightDownIconThin,
  UTurnRightUpIconLight,
  UTurnRightUpIconRegular,
  UTurnRightUpIconSolid,
  UTurnRightUpIconThin,
  UTurnUpLeftIconLight,
  UTurnUpLeftIconRegular,
  UTurnUpLeftIconSolid,
  UTurnUpLeftIconThin,
  UTurnUpRightIconLight,
  UTurnUpRightIconRegular,
  UTurnUpRightIconSolid,
  UTurnUpRightIconThin,
  UfoIconLight,
  UfoIconRegular,
  UfoIconSolid,
  UfoIconThin,
  UfoBeamIconLight,
  UfoBeamIconRegular,
  UfoBeamIconSolid,
  UfoBeamIconThin,
  UmbrellaIconLight,
  UmbrellaIconRegular,
  UmbrellaIconSolid,
  UmbrellaIconThin,
  UmbrellaAltIconLight,
  UmbrellaAltIconRegular,
  UmbrellaAltIconSolid,
  UmbrellaAltIconThin,
  UmbrellaBeachIconLight,
  UmbrellaBeachIconRegular,
  UmbrellaBeachIconSolid,
  UmbrellaBeachIconThin,
  UnderlineIconLight,
  UnderlineIconRegular,
  UnderlineIconSolid,
  UnderlineIconThin,
  UnicornIconLight,
  UnicornIconRegular,
  UnicornIconSolid,
  UnicornIconThin,
  UnicycleIconLight,
  UnicycleIconRegular,
  UnicycleIconSolid,
  UnicycleIconThin,
  UniformMartialArtsIconLight,
  UniformMartialArtsIconRegular,
  UniformMartialArtsIconSolid,
  UniformMartialArtsIconThin,
  UnionIconLight,
  UnionIconRegular,
  UnionIconSolid,
  UnionIconThin,
  UniversalAccessIconLight,
  UniversalAccessIconRegular,
  UniversalAccessIconSolid,
  UniversalAccessIconThin,
  UnlockIconLight,
  UnlockIconRegular,
  UnlockIconSolid,
  UnlockIconThin,
  UnlockAltIconLight,
  UnlockAltIconRegular,
  UnlockAltIconSolid,
  UnlockAltIconThin,
  UpFromBracketIconLight,
  UpFromBracketIconRegular,
  UpFromBracketIconSolid,
  UpFromBracketIconThin,
  UpFromDottedLineIconLight,
  UpFromDottedLineIconRegular,
  UpFromDottedLineIconSolid,
  UpFromDottedLineIconThin,
  UpLeftIconLight,
  UpLeftIconRegular,
  UpLeftIconSolid,
  UpLeftIconThin,
  UpLongToLineIconLight,
  UpLongToLineIconRegular,
  UpLongToLineIconSolid,
  UpLongToLineIconThin,
  UpRightIconLight,
  UpRightIconRegular,
  UpRightIconSolid,
  UpRightIconThin,
  UpToBracketIconLight,
  UpToBracketIconRegular,
  UpToBracketIconSolid,
  UpToBracketIconThin,
  UpToDottedLineIconLight,
  UpToDottedLineIconRegular,
  UpToDottedLineIconSolid,
  UpToDottedLineIconThin,
  UploadIconLight,
  UploadIconRegular,
  UploadIconSolid,
  UploadIconThin,
  UsbDriveIconLight,
  UsbDriveIconRegular,
  UsbDriveIconSolid,
  UsbDriveIconThin,
  UserIconLight,
  UserIconRegular,
  UserIconSolid,
  UserIconThin,
  UserAlienIconLight,
  UserAlienIconRegular,
  UserAlienIconSolid,
  UserAlienIconThin,
  UserAltSlashIconLight,
  UserAltSlashIconRegular,
  UserAltSlashIconSolid,
  UserAltSlashIconThin,
  UserAstronautIconLight,
  UserAstronautIconRegular,
  UserAstronautIconSolid,
  UserAstronautIconThin,
  UserBeardIconLight,
  UserBeardIconRegular,
  UserBeardIconSolid,
  UserBeardIconThin,
  UserBeardBoltIconLight,
  UserBeardBoltIconRegular,
  UserBeardBoltIconSolid,
  UserBeardBoltIconThin,
  UserBountyHunterIconLight,
  UserBountyHunterIconRegular,
  UserBountyHunterIconSolid,
  UserBountyHunterIconThin,
  UserCheckIconLight,
  UserCheckIconRegular,
  UserCheckIconSolid,
  UserCheckIconThin,
  UserChefIconLight,
  UserChefIconRegular,
  UserChefIconSolid,
  UserChefIconThin,
  UserChefHairLongIconLight,
  UserChefHairLongIconRegular,
  UserChefHairLongIconSolid,
  UserChefHairLongIconThin,
  UserCircleMinusIconLight,
  UserCircleMinusIconRegular,
  UserCircleMinusIconSolid,
  UserCircleMinusIconThin,
  UserCirclePlusIconLight,
  UserCirclePlusIconRegular,
  UserCirclePlusIconSolid,
  UserCirclePlusIconThin,
  UserClockIconLight,
  UserClockIconRegular,
  UserClockIconSolid,
  UserClockIconThin,
  UserCogIconLight,
  UserCogIconRegular,
  UserCogIconSolid,
  UserCogIconThin,
  UserConstructionIconLight,
  UserConstructionIconRegular,
  UserConstructionIconSolid,
  UserConstructionIconThin,
  UserCowboyIconLight,
  UserCowboyIconRegular,
  UserCowboyIconSolid,
  UserCowboyIconThin,
  UserCrownIconLight,
  UserCrownIconRegular,
  UserCrownIconSolid,
  UserCrownIconThin,
  UserDashedIconLight,
  UserDashedIconRegular,
  UserDashedIconSolid,
  UserDashedIconThin,
  UserDoctorIconLight,
  UserDoctorIconRegular,
  UserDoctorIconSolid,
  UserDoctorIconThin,
  UserDoctorHairIconLight,
  UserDoctorHairIconRegular,
  UserDoctorHairIconSolid,
  UserDoctorHairIconThin,
  UserDoctorHairLongIconLight,
  UserDoctorHairLongIconRegular,
  UserDoctorHairLongIconSolid,
  UserDoctorHairLongIconThin,
  UserDoctorHairMulletIconLight,
  UserDoctorHairMulletIconRegular,
  UserDoctorHairMulletIconSolid,
  UserDoctorHairMulletIconThin,
  UserDoctorMessageIconLight,
  UserDoctorMessageIconRegular,
  UserDoctorMessageIconSolid,
  UserDoctorMessageIconThin,
  UserEditIconLight,
  UserEditIconRegular,
  UserEditIconSolid,
  UserEditIconThin,
  UserFriendsIconLight,
  UserFriendsIconRegular,
  UserFriendsIconSolid,
  UserFriendsIconThin,
  UserGraduateIconLight,
  UserGraduateIconRegular,
  UserGraduateIconSolid,
  UserGraduateIconThin,
  UserGroupCrownIconLight,
  UserGroupCrownIconRegular,
  UserGroupCrownIconSolid,
  UserGroupCrownIconThin,
  UserGroupSimpleIconLight,
  UserGroupSimpleIconRegular,
  UserGroupSimpleIconSolid,
  UserGroupSimpleIconThin,
  UserHairIconLight,
  UserHairIconRegular,
  UserHairIconSolid,
  UserHairIconThin,
  UserHairBunsIconLight,
  UserHairBunsIconRegular,
  UserHairBunsIconSolid,
  UserHairBunsIconThin,
  UserHairLongIconLight,
  UserHairLongIconRegular,
  UserHairLongIconSolid,
  UserHairLongIconThin,
  UserHatTieIconLight,
  UserHatTieIconRegular,
  UserHatTieIconSolid,
  UserHatTieIconThin,
  UserHatTieMagnifyingGlassIconLight,
  UserHatTieMagnifyingGlassIconRegular,
  UserHatTieMagnifyingGlassIconSolid,
  UserHatTieMagnifyingGlassIconThin,
  UserHeadsetIconLight,
  UserHeadsetIconRegular,
  UserHeadsetIconSolid,
  UserHeadsetIconThin,
  UserHoodieIconLight,
  UserHoodieIconRegular,
  UserHoodieIconSolid,
  UserHoodieIconThin,
  UserInjuredIconLight,
  UserInjuredIconRegular,
  UserInjuredIconSolid,
  UserInjuredIconThin,
  UserKeyIconLight,
  UserKeyIconRegular,
  UserKeyIconSolid,
  UserKeyIconThin,
  UserLockIconLight,
  UserLockIconRegular,
  UserLockIconSolid,
  UserLockIconThin,
  UserMagnifyingGlassIconLight,
  UserMagnifyingGlassIconRegular,
  UserMagnifyingGlassIconSolid,
  UserMagnifyingGlassIconThin,
  UserMessageIconLight,
  UserMessageIconRegular,
  UserMessageIconSolid,
  UserMessageIconThin,
  UserMicrophoneIconLight,
  UserMicrophoneIconRegular,
  UserMicrophoneIconSolid,
  UserMicrophoneIconThin,
  UserMinusIconLight,
  UserMinusIconRegular,
  UserMinusIconSolid,
  UserMinusIconThin,
  UserMusicIconLight,
  UserMusicIconRegular,
  UserMusicIconSolid,
  UserMusicIconThin,
  UserNinjaIconLight,
  UserNinjaIconRegular,
  UserNinjaIconSolid,
  UserNinjaIconThin,
  UserNurseIconLight,
  UserNurseIconRegular,
  UserNurseIconSolid,
  UserNurseIconThin,
  UserNurseHairIconLight,
  UserNurseHairIconRegular,
  UserNurseHairIconSolid,
  UserNurseHairIconThin,
  UserNurseHairLongIconLight,
  UserNurseHairLongIconRegular,
  UserNurseHairLongIconSolid,
  UserNurseHairLongIconThin,
  UserPilotIconLight,
  UserPilotIconRegular,
  UserPilotIconSolid,
  UserPilotIconThin,
  UserPilotHairLongIconLight,
  UserPilotHairLongIconRegular,
  UserPilotHairLongIconSolid,
  UserPilotHairLongIconThin,
  UserPilotTieIconLight,
  UserPilotTieIconRegular,
  UserPilotTieIconSolid,
  UserPilotTieIconThin,
  UserPilotTieHairLongIconLight,
  UserPilotTieHairLongIconRegular,
  UserPilotTieHairLongIconSolid,
  UserPilotTieHairLongIconThin,
  UserPlusIconLight,
  UserPlusIconRegular,
  UserPlusIconSolid,
  UserPlusIconThin,
  UserPoliceIconLight,
  UserPoliceIconRegular,
  UserPoliceIconSolid,
  UserPoliceIconThin,
  UserPoliceHairLongIconLight,
  UserPoliceHairLongIconRegular,
  UserPoliceHairLongIconSolid,
  UserPoliceHairLongIconThin,
  UserPoliceTieIconLight,
  UserPoliceTieIconRegular,
  UserPoliceTieIconSolid,
  UserPoliceTieIconThin,
  UserPoliceTieHairLongIconLight,
  UserPoliceTieHairLongIconRegular,
  UserPoliceTieHairLongIconSolid,
  UserPoliceTieHairLongIconThin,
  UserQuestionIconLight,
  UserQuestionIconRegular,
  UserQuestionIconSolid,
  UserQuestionIconThin,
  UserRobotIconLight,
  UserRobotIconRegular,
  UserRobotIconSolid,
  UserRobotIconThin,
  UserRobotXmarksIconLight,
  UserRobotXmarksIconRegular,
  UserRobotXmarksIconSolid,
  UserRobotXmarksIconThin,
  UserSecretIconLight,
  UserSecretIconRegular,
  UserSecretIconSolid,
  UserSecretIconThin,
  UserShakespeareIconLight,
  UserShakespeareIconRegular,
  UserShakespeareIconSolid,
  UserShakespeareIconThin,
  UserShieldIconLight,
  UserShieldIconRegular,
  UserShieldIconSolid,
  UserShieldIconThin,
  UserSithIconLight,
  UserSithIconRegular,
  UserSithIconSolid,
  UserSithIconThin,
  UserTagIconLight,
  UserTagIconRegular,
  UserTagIconSolid,
  UserTagIconThin,
  UserTieIconLight,
  UserTieIconRegular,
  UserTieIconSolid,
  UserTieIconThin,
  UserTieHairIconLight,
  UserTieHairIconRegular,
  UserTieHairIconSolid,
  UserTieHairIconThin,
  UserTieHairLongIconLight,
  UserTieHairLongIconRegular,
  UserTieHairLongIconSolid,
  UserTieHairLongIconThin,
  UserTieHairMulletIconLight,
  UserTieHairMulletIconRegular,
  UserTieHairMulletIconSolid,
  UserTieHairMulletIconThin,
  UserTimesIconLight,
  UserTimesIconRegular,
  UserTimesIconSolid,
  UserTimesIconThin,
  UserUnlockIconLight,
  UserUnlockIconRegular,
  UserUnlockIconSolid,
  UserUnlockIconThin,
  UserViewfinderIconLight,
  UserViewfinderIconRegular,
  UserViewfinderIconSolid,
  UserViewfinderIconThin,
  UserVisorIconLight,
  UserVisorIconRegular,
  UserVisorIconSolid,
  UserVisorIconThin,
  UserVneckIconLight,
  UserVneckIconRegular,
  UserVneckIconSolid,
  UserVneckIconThin,
  UserVneckHairIconLight,
  UserVneckHairIconRegular,
  UserVneckHairIconSolid,
  UserVneckHairIconThin,
  UserVneckHairLongIconLight,
  UserVneckHairLongIconRegular,
  UserVneckHairLongIconSolid,
  UserVneckHairLongIconThin,
  UserVneckHairMulletIconLight,
  UserVneckHairMulletIconRegular,
  UserVneckHairMulletIconSolid,
  UserVneckHairMulletIconThin,
  UsersIconLight,
  UsersIconRegular,
  UsersIconSolid,
  UsersIconThin,
  UsersBetweenLinesIconLight,
  UsersBetweenLinesIconRegular,
  UsersBetweenLinesIconSolid,
  UsersBetweenLinesIconThin,
  UsersCogIconLight,
  UsersCogIconRegular,
  UsersCogIconSolid,
  UsersCogIconThin,
  UsersLineIconLight,
  UsersLineIconRegular,
  UsersLineIconSolid,
  UsersLineIconThin,
  UsersMedicalIconLight,
  UsersMedicalIconRegular,
  UsersMedicalIconSolid,
  UsersMedicalIconThin,
  UsersRaysIconLight,
  UsersRaysIconRegular,
  UsersRaysIconSolid,
  UsersRaysIconThin,
  UsersRectangleIconLight,
  UsersRectangleIconRegular,
  UsersRectangleIconSolid,
  UsersRectangleIconThin,
  UsersSlashIconLight,
  UsersSlashIconRegular,
  UsersSlashIconSolid,
  UsersSlashIconThin,
  UsersViewfinderIconLight,
  UsersViewfinderIconRegular,
  UsersViewfinderIconSolid,
  UsersViewfinderIconThin,
  UtensilsSlashIconLight,
  UtensilsSlashIconRegular,
  UtensilsSlashIconSolid,
  UtensilsSlashIconThin,
  UtilityCanIconLight,
  UtilityCanIconRegular,
  UtilityCanIconSolid,
  UtilityCanIconThin,
  UtilityPoleIconLight,
  UtilityPoleIconRegular,
  UtilityPoleIconSolid,
  UtilityPoleIconThin,
  UtilityPoleDoubleIconLight,
  UtilityPoleDoubleIconRegular,
  UtilityPoleDoubleIconSolid,
  UtilityPoleDoubleIconThin,
} from "../../../icons/static/classic/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UVariants = {
  "light": UIconLight,
  "regular": UIconRegular,
  "solid": UIconSolid,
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
  "light": UTurnIconLight,
  "regular": UTurnIconRegular,
  "solid": UTurnIconSolid,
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
  "light": UTurnDownLeftIconLight,
  "regular": UTurnDownLeftIconRegular,
  "solid": UTurnDownLeftIconSolid,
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
  "light": UTurnDownRightIconLight,
  "regular": UTurnDownRightIconRegular,
  "solid": UTurnDownRightIconSolid,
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
  "light": UTurnLeftUpIconLight,
  "regular": UTurnLeftUpIconRegular,
  "solid": UTurnLeftUpIconSolid,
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
  "light": UTurnRightDownIconLight,
  "regular": UTurnRightDownIconRegular,
  "solid": UTurnRightDownIconSolid,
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
  "light": UTurnRightUpIconLight,
  "regular": UTurnRightUpIconRegular,
  "solid": UTurnRightUpIconSolid,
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
  "light": UTurnUpLeftIconLight,
  "regular": UTurnUpLeftIconRegular,
  "solid": UTurnUpLeftIconSolid,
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
  "light": UTurnUpRightIconLight,
  "regular": UTurnUpRightIconRegular,
  "solid": UTurnUpRightIconSolid,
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
  "light": UfoIconLight,
  "regular": UfoIconRegular,
  "solid": UfoIconSolid,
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
  "light": UfoBeamIconLight,
  "regular": UfoBeamIconRegular,
  "solid": UfoBeamIconSolid,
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
  "light": UmbrellaIconLight,
  "regular": UmbrellaIconRegular,
  "solid": UmbrellaIconSolid,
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
  "light": UmbrellaAltIconLight,
  "regular": UmbrellaAltIconRegular,
  "solid": UmbrellaAltIconSolid,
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
  "light": UmbrellaBeachIconLight,
  "regular": UmbrellaBeachIconRegular,
  "solid": UmbrellaBeachIconSolid,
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
  "light": UnderlineIconLight,
  "regular": UnderlineIconRegular,
  "solid": UnderlineIconSolid,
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
  "light": UnicornIconLight,
  "regular": UnicornIconRegular,
  "solid": UnicornIconSolid,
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
  "light": UnicycleIconLight,
  "regular": UnicycleIconRegular,
  "solid": UnicycleIconSolid,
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
  "light": UniformMartialArtsIconLight,
  "regular": UniformMartialArtsIconRegular,
  "solid": UniformMartialArtsIconSolid,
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
  "solid": UnionIconSolid,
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
  "light": UniversalAccessIconLight,
  "regular": UniversalAccessIconRegular,
  "solid": UniversalAccessIconSolid,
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
  "light": UnlockIconLight,
  "regular": UnlockIconRegular,
  "solid": UnlockIconSolid,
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
  "light": UnlockAltIconLight,
  "regular": UnlockAltIconRegular,
  "solid": UnlockAltIconSolid,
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
  "light": UpFromBracketIconLight,
  "regular": UpFromBracketIconRegular,
  "solid": UpFromBracketIconSolid,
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
  "light": UpFromDottedLineIconLight,
  "regular": UpFromDottedLineIconRegular,
  "solid": UpFromDottedLineIconSolid,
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
  "light": UpLeftIconLight,
  "regular": UpLeftIconRegular,
  "solid": UpLeftIconSolid,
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
  "light": UpLongToLineIconLight,
  "regular": UpLongToLineIconRegular,
  "solid": UpLongToLineIconSolid,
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
  "light": UpRightIconLight,
  "regular": UpRightIconRegular,
  "solid": UpRightIconSolid,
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
  "light": UpToBracketIconLight,
  "regular": UpToBracketIconRegular,
  "solid": UpToBracketIconSolid,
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
  "light": UpToDottedLineIconLight,
  "regular": UpToDottedLineIconRegular,
  "solid": UpToDottedLineIconSolid,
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
  "light": UploadIconLight,
  "regular": UploadIconRegular,
  "solid": UploadIconSolid,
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
  "light": UsbDriveIconLight,
  "regular": UsbDriveIconRegular,
  "solid": UsbDriveIconSolid,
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
  "light": UserIconLight,
  "regular": UserIconRegular,
  "solid": UserIconSolid,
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
  "light": UserAlienIconLight,
  "regular": UserAlienIconRegular,
  "solid": UserAlienIconSolid,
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
  "light": UserAltSlashIconLight,
  "regular": UserAltSlashIconRegular,
  "solid": UserAltSlashIconSolid,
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
  "light": UserAstronautIconLight,
  "regular": UserAstronautIconRegular,
  "solid": UserAstronautIconSolid,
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
  "light": UserBeardIconLight,
  "regular": UserBeardIconRegular,
  "solid": UserBeardIconSolid,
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
  "light": UserBeardBoltIconLight,
  "regular": UserBeardBoltIconRegular,
  "solid": UserBeardBoltIconSolid,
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
  "light": UserBountyHunterIconLight,
  "regular": UserBountyHunterIconRegular,
  "solid": UserBountyHunterIconSolid,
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
  "light": UserCheckIconLight,
  "regular": UserCheckIconRegular,
  "solid": UserCheckIconSolid,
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
  "light": UserChefIconLight,
  "regular": UserChefIconRegular,
  "solid": UserChefIconSolid,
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
  "light": UserChefHairLongIconLight,
  "regular": UserChefHairLongIconRegular,
  "solid": UserChefHairLongIconSolid,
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
  "light": UserCircleMinusIconLight,
  "regular": UserCircleMinusIconRegular,
  "solid": UserCircleMinusIconSolid,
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
  "light": UserCirclePlusIconLight,
  "regular": UserCirclePlusIconRegular,
  "solid": UserCirclePlusIconSolid,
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
  "light": UserClockIconLight,
  "regular": UserClockIconRegular,
  "solid": UserClockIconSolid,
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
  "light": UserCogIconLight,
  "regular": UserCogIconRegular,
  "solid": UserCogIconSolid,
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
  "light": UserConstructionIconLight,
  "regular": UserConstructionIconRegular,
  "solid": UserConstructionIconSolid,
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
  "light": UserCowboyIconLight,
  "regular": UserCowboyIconRegular,
  "solid": UserCowboyIconSolid,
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
  "light": UserCrownIconLight,
  "regular": UserCrownIconRegular,
  "solid": UserCrownIconSolid,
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
  "light": UserDashedIconLight,
  "regular": UserDashedIconRegular,
  "solid": UserDashedIconSolid,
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
  "light": UserDoctorIconLight,
  "regular": UserDoctorIconRegular,
  "solid": UserDoctorIconSolid,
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
  "light": UserDoctorHairIconLight,
  "regular": UserDoctorHairIconRegular,
  "solid": UserDoctorHairIconSolid,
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
  "light": UserDoctorHairLongIconLight,
  "regular": UserDoctorHairLongIconRegular,
  "solid": UserDoctorHairLongIconSolid,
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
  "light": UserDoctorHairMulletIconLight,
  "regular": UserDoctorHairMulletIconRegular,
  "solid": UserDoctorHairMulletIconSolid,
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
  "light": UserDoctorMessageIconLight,
  "regular": UserDoctorMessageIconRegular,
  "solid": UserDoctorMessageIconSolid,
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
  "light": UserEditIconLight,
  "regular": UserEditIconRegular,
  "solid": UserEditIconSolid,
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
  "light": UserFriendsIconLight,
  "regular": UserFriendsIconRegular,
  "solid": UserFriendsIconSolid,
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
  "light": UserGraduateIconLight,
  "regular": UserGraduateIconRegular,
  "solid": UserGraduateIconSolid,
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
  "light": UserGroupCrownIconLight,
  "regular": UserGroupCrownIconRegular,
  "solid": UserGroupCrownIconSolid,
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
  "light": UserGroupSimpleIconLight,
  "regular": UserGroupSimpleIconRegular,
  "solid": UserGroupSimpleIconSolid,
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
  "light": UserHairIconLight,
  "regular": UserHairIconRegular,
  "solid": UserHairIconSolid,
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
  "light": UserHairBunsIconLight,
  "regular": UserHairBunsIconRegular,
  "solid": UserHairBunsIconSolid,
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
  "light": UserHairLongIconLight,
  "regular": UserHairLongIconRegular,
  "solid": UserHairLongIconSolid,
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
  "light": UserHatTieIconLight,
  "regular": UserHatTieIconRegular,
  "solid": UserHatTieIconSolid,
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
  "light": UserHatTieMagnifyingGlassIconLight,
  "regular": UserHatTieMagnifyingGlassIconRegular,
  "solid": UserHatTieMagnifyingGlassIconSolid,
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
  "light": UserHeadsetIconLight,
  "regular": UserHeadsetIconRegular,
  "solid": UserHeadsetIconSolid,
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
  "light": UserHoodieIconLight,
  "regular": UserHoodieIconRegular,
  "solid": UserHoodieIconSolid,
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
  "light": UserInjuredIconLight,
  "regular": UserInjuredIconRegular,
  "solid": UserInjuredIconSolid,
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
  "light": UserKeyIconLight,
  "regular": UserKeyIconRegular,
  "solid": UserKeyIconSolid,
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
  "light": UserLockIconLight,
  "regular": UserLockIconRegular,
  "solid": UserLockIconSolid,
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
  "light": UserMagnifyingGlassIconLight,
  "regular": UserMagnifyingGlassIconRegular,
  "solid": UserMagnifyingGlassIconSolid,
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
  "light": UserMessageIconLight,
  "regular": UserMessageIconRegular,
  "solid": UserMessageIconSolid,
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
  "light": UserMicrophoneIconLight,
  "regular": UserMicrophoneIconRegular,
  "solid": UserMicrophoneIconSolid,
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
  "light": UserMinusIconLight,
  "regular": UserMinusIconRegular,
  "solid": UserMinusIconSolid,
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
  "light": UserMusicIconLight,
  "regular": UserMusicIconRegular,
  "solid": UserMusicIconSolid,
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
  "light": UserNinjaIconLight,
  "regular": UserNinjaIconRegular,
  "solid": UserNinjaIconSolid,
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
  "light": UserNurseIconLight,
  "regular": UserNurseIconRegular,
  "solid": UserNurseIconSolid,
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
  "light": UserNurseHairIconLight,
  "regular": UserNurseHairIconRegular,
  "solid": UserNurseHairIconSolid,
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
  "light": UserNurseHairLongIconLight,
  "regular": UserNurseHairLongIconRegular,
  "solid": UserNurseHairLongIconSolid,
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
  "light": UserPilotIconLight,
  "regular": UserPilotIconRegular,
  "solid": UserPilotIconSolid,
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
  "light": UserPilotHairLongIconLight,
  "regular": UserPilotHairLongIconRegular,
  "solid": UserPilotHairLongIconSolid,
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
  "light": UserPilotTieIconLight,
  "regular": UserPilotTieIconRegular,
  "solid": UserPilotTieIconSolid,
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
  "light": UserPilotTieHairLongIconLight,
  "regular": UserPilotTieHairLongIconRegular,
  "solid": UserPilotTieHairLongIconSolid,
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
  "light": UserPlusIconLight,
  "regular": UserPlusIconRegular,
  "solid": UserPlusIconSolid,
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
  "light": UserPoliceIconLight,
  "regular": UserPoliceIconRegular,
  "solid": UserPoliceIconSolid,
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
  "light": UserPoliceHairLongIconLight,
  "regular": UserPoliceHairLongIconRegular,
  "solid": UserPoliceHairLongIconSolid,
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
  "light": UserPoliceTieIconLight,
  "regular": UserPoliceTieIconRegular,
  "solid": UserPoliceTieIconSolid,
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
  "light": UserPoliceTieHairLongIconLight,
  "regular": UserPoliceTieHairLongIconRegular,
  "solid": UserPoliceTieHairLongIconSolid,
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
  "light": UserQuestionIconLight,
  "regular": UserQuestionIconRegular,
  "solid": UserQuestionIconSolid,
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
  "light": UserRobotIconLight,
  "regular": UserRobotIconRegular,
  "solid": UserRobotIconSolid,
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
  "light": UserRobotXmarksIconLight,
  "regular": UserRobotXmarksIconRegular,
  "solid": UserRobotXmarksIconSolid,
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
  "light": UserSecretIconLight,
  "regular": UserSecretIconRegular,
  "solid": UserSecretIconSolid,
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
  "light": UserShakespeareIconLight,
  "regular": UserShakespeareIconRegular,
  "solid": UserShakespeareIconSolid,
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
  "light": UserShieldIconLight,
  "regular": UserShieldIconRegular,
  "solid": UserShieldIconSolid,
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
  "light": UserSithIconLight,
  "regular": UserSithIconRegular,
  "solid": UserSithIconSolid,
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
  "light": UserTagIconLight,
  "regular": UserTagIconRegular,
  "solid": UserTagIconSolid,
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
  "light": UserTieIconLight,
  "regular": UserTieIconRegular,
  "solid": UserTieIconSolid,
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
  "light": UserTieHairIconLight,
  "regular": UserTieHairIconRegular,
  "solid": UserTieHairIconSolid,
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
  "light": UserTieHairLongIconLight,
  "regular": UserTieHairLongIconRegular,
  "solid": UserTieHairLongIconSolid,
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
  "light": UserTieHairMulletIconLight,
  "regular": UserTieHairMulletIconRegular,
  "solid": UserTieHairMulletIconSolid,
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
  "light": UserTimesIconLight,
  "regular": UserTimesIconRegular,
  "solid": UserTimesIconSolid,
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
  "light": UserUnlockIconLight,
  "regular": UserUnlockIconRegular,
  "solid": UserUnlockIconSolid,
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
  "light": UserViewfinderIconLight,
  "regular": UserViewfinderIconRegular,
  "solid": UserViewfinderIconSolid,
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
  "light": UserVisorIconLight,
  "regular": UserVisorIconRegular,
  "solid": UserVisorIconSolid,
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
  "light": UserVneckIconLight,
  "regular": UserVneckIconRegular,
  "solid": UserVneckIconSolid,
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
  "light": UserVneckHairIconLight,
  "regular": UserVneckHairIconRegular,
  "solid": UserVneckHairIconSolid,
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
  "light": UserVneckHairLongIconLight,
  "regular": UserVneckHairLongIconRegular,
  "solid": UserVneckHairLongIconSolid,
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
  "light": UserVneckHairMulletIconLight,
  "regular": UserVneckHairMulletIconRegular,
  "solid": UserVneckHairMulletIconSolid,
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
  "light": UsersIconLight,
  "regular": UsersIconRegular,
  "solid": UsersIconSolid,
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
  "light": UsersBetweenLinesIconLight,
  "regular": UsersBetweenLinesIconRegular,
  "solid": UsersBetweenLinesIconSolid,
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
  "light": UsersCogIconLight,
  "regular": UsersCogIconRegular,
  "solid": UsersCogIconSolid,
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
  "light": UsersLineIconLight,
  "regular": UsersLineIconRegular,
  "solid": UsersLineIconSolid,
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
  "light": UsersMedicalIconLight,
  "regular": UsersMedicalIconRegular,
  "solid": UsersMedicalIconSolid,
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
  "light": UsersRaysIconLight,
  "regular": UsersRaysIconRegular,
  "solid": UsersRaysIconSolid,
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
  "light": UsersRectangleIconLight,
  "regular": UsersRectangleIconRegular,
  "solid": UsersRectangleIconSolid,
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
  "light": UsersSlashIconLight,
  "regular": UsersSlashIconRegular,
  "solid": UsersSlashIconSolid,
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
  "light": UsersViewfinderIconLight,
  "regular": UsersViewfinderIconRegular,
  "solid": UsersViewfinderIconSolid,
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
  "light": UtensilsSlashIconLight,
  "regular": UtensilsSlashIconRegular,
  "solid": UtensilsSlashIconSolid,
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
  "light": UtilityCanIconLight,
  "regular": UtilityCanIconRegular,
  "solid": UtilityCanIconSolid,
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
  "light": UtilityPoleIconLight,
  "regular": UtilityPoleIconRegular,
  "solid": UtilityPoleIconSolid,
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
  "light": UtilityPoleDoubleIconLight,
  "regular": UtilityPoleDoubleIconRegular,
  "solid": UtilityPoleDoubleIconSolid,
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
