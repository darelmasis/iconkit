import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserMessageIconLight as UserMessageIconLightClassic, UserMessageIconRegular as UserMessageIconRegularClassic, UserMessageIconSolid as UserMessageIconSolidClassic, UserMessageIconThin as UserMessageIconThinClassic } from "../static/classic/u.js";
import { UserMessageIconDefault as UserMessageIconDefaultDuotone, UserMessageIconLight as UserMessageIconLightDuotone, UserMessageIconRegular as UserMessageIconRegularDuotone, UserMessageIconThin as UserMessageIconThinDuotone } from "../static/duotone/u.js";
import { UserMessageIconLight as UserMessageIconLightSharp, UserMessageIconRegular as UserMessageIconRegularSharp, UserMessageIconSolid as UserMessageIconSolidSharp, UserMessageIconThin as UserMessageIconThinSharp } from "../static/sharp/u.js";
import { UserMessageIconLight as UserMessageIconLightSharpDuotone, UserMessageIconRegular as UserMessageIconRegularSharpDuotone, UserMessageIconSolid as UserMessageIconSolidSharpDuotone, UserMessageIconThin as UserMessageIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserMessageIconLightClassic,
    "regular": UserMessageIconRegularClassic,
    "solid": UserMessageIconSolidClassic,
    "thin": UserMessageIconThinClassic,
  },
  "duotone": {
    "default": UserMessageIconDefaultDuotone,
    "light": UserMessageIconLightDuotone,
    "regular": UserMessageIconRegularDuotone,
    "thin": UserMessageIconThinDuotone,
  },
  "sharp": {
    "light": UserMessageIconLightSharp,
    "regular": UserMessageIconRegularSharp,
    "solid": UserMessageIconSolidSharp,
    "thin": UserMessageIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserMessageIconLightSharpDuotone,
    "regular": UserMessageIconRegularSharpDuotone,
    "solid": UserMessageIconSolidSharpDuotone,
    "thin": UserMessageIconThinSharpDuotone,
  },
};

export const UserMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
