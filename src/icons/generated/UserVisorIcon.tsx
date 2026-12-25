import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserVisorIconLight as UserVisorIconLightClassic, UserVisorIconRegular as UserVisorIconRegularClassic, UserVisorIconSolid as UserVisorIconSolidClassic, UserVisorIconThin as UserVisorIconThinClassic } from "../static/classic/u.js";
import { UserVisorIconDefault as UserVisorIconDefaultDuotone, UserVisorIconLight as UserVisorIconLightDuotone, UserVisorIconRegular as UserVisorIconRegularDuotone, UserVisorIconThin as UserVisorIconThinDuotone } from "../static/duotone/u.js";
import { UserVisorIconLight as UserVisorIconLightSharp, UserVisorIconRegular as UserVisorIconRegularSharp, UserVisorIconSolid as UserVisorIconSolidSharp, UserVisorIconThin as UserVisorIconThinSharp } from "../static/sharp/u.js";
import { UserVisorIconLight as UserVisorIconLightSharpDuotone, UserVisorIconRegular as UserVisorIconRegularSharpDuotone, UserVisorIconSolid as UserVisorIconSolidSharpDuotone, UserVisorIconThin as UserVisorIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserVisorIconLightClassic,
    "regular": UserVisorIconRegularClassic,
    "solid": UserVisorIconSolidClassic,
    "thin": UserVisorIconThinClassic,
  },
  "duotone": {
    "default": UserVisorIconDefaultDuotone,
    "light": UserVisorIconLightDuotone,
    "regular": UserVisorIconRegularDuotone,
    "thin": UserVisorIconThinDuotone,
  },
  "sharp": {
    "light": UserVisorIconLightSharp,
    "regular": UserVisorIconRegularSharp,
    "solid": UserVisorIconSolidSharp,
    "thin": UserVisorIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserVisorIconLightSharpDuotone,
    "regular": UserVisorIconRegularSharpDuotone,
    "solid": UserVisorIconSolidSharpDuotone,
    "thin": UserVisorIconThinSharpDuotone,
  },
};

export const UserVisorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
