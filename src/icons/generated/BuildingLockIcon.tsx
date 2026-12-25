import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingLockIconLight as BuildingLockIconLightClassic, BuildingLockIconRegular as BuildingLockIconRegularClassic, BuildingLockIconSolid as BuildingLockIconSolidClassic, BuildingLockIconThin as BuildingLockIconThinClassic } from "../static/classic/b.js";
import { BuildingLockIconDefault as BuildingLockIconDefaultDuotone, BuildingLockIconLight as BuildingLockIconLightDuotone, BuildingLockIconRegular as BuildingLockIconRegularDuotone, BuildingLockIconThin as BuildingLockIconThinDuotone } from "../static/duotone/b.js";
import { BuildingLockIconLight as BuildingLockIconLightSharp, BuildingLockIconRegular as BuildingLockIconRegularSharp, BuildingLockIconSolid as BuildingLockIconSolidSharp, BuildingLockIconThin as BuildingLockIconThinSharp } from "../static/sharp/b.js";
import { BuildingLockIconLight as BuildingLockIconLightSharpDuotone, BuildingLockIconRegular as BuildingLockIconRegularSharpDuotone, BuildingLockIconSolid as BuildingLockIconSolidSharpDuotone, BuildingLockIconThin as BuildingLockIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingLockIconLightClassic,
    "regular": BuildingLockIconRegularClassic,
    "solid": BuildingLockIconSolidClassic,
    "thin": BuildingLockIconThinClassic,
  },
  "duotone": {
    "default": BuildingLockIconDefaultDuotone,
    "light": BuildingLockIconLightDuotone,
    "regular": BuildingLockIconRegularDuotone,
    "thin": BuildingLockIconThinDuotone,
  },
  "sharp": {
    "light": BuildingLockIconLightSharp,
    "regular": BuildingLockIconRegularSharp,
    "solid": BuildingLockIconSolidSharp,
    "thin": BuildingLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingLockIconLightSharpDuotone,
    "regular": BuildingLockIconRegularSharpDuotone,
    "solid": BuildingLockIconSolidSharpDuotone,
    "thin": BuildingLockIconThinSharpDuotone,
  },
};

export const BuildingLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
