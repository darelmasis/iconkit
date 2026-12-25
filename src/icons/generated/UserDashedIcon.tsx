import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDashedIconLight as UserDashedIconLightClassic, UserDashedIconRegular as UserDashedIconRegularClassic, UserDashedIconSolid as UserDashedIconSolidClassic, UserDashedIconThin as UserDashedIconThinClassic } from "../static/classic/u.js";
import { UserDashedIconDefault as UserDashedIconDefaultDuotone, UserDashedIconLight as UserDashedIconLightDuotone, UserDashedIconRegular as UserDashedIconRegularDuotone, UserDashedIconThin as UserDashedIconThinDuotone } from "../static/duotone/u.js";
import { UserDashedIconLight as UserDashedIconLightSharp, UserDashedIconRegular as UserDashedIconRegularSharp, UserDashedIconSolid as UserDashedIconSolidSharp, UserDashedIconThin as UserDashedIconThinSharp } from "../static/sharp/u.js";
import { UserDashedIconLight as UserDashedIconLightSharpDuotone, UserDashedIconRegular as UserDashedIconRegularSharpDuotone, UserDashedIconSolid as UserDashedIconSolidSharpDuotone, UserDashedIconThin as UserDashedIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDashedIconLightClassic,
    "regular": UserDashedIconRegularClassic,
    "solid": UserDashedIconSolidClassic,
    "thin": UserDashedIconThinClassic,
  },
  "duotone": {
    "default": UserDashedIconDefaultDuotone,
    "light": UserDashedIconLightDuotone,
    "regular": UserDashedIconRegularDuotone,
    "thin": UserDashedIconThinDuotone,
  },
  "sharp": {
    "light": UserDashedIconLightSharp,
    "regular": UserDashedIconRegularSharp,
    "solid": UserDashedIconSolidSharp,
    "thin": UserDashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDashedIconLightSharpDuotone,
    "regular": UserDashedIconRegularSharpDuotone,
    "solid": UserDashedIconSolidSharpDuotone,
    "thin": UserDashedIconThinSharpDuotone,
  },
};

export const UserDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
