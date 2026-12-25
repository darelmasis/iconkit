import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserSecretIconLight as UserSecretIconLightClassic, UserSecretIconRegular as UserSecretIconRegularClassic, UserSecretIconSolid as UserSecretIconSolidClassic, UserSecretIconThin as UserSecretIconThinClassic } from "../static/classic/u.js";
import { UserSecretIconDefault as UserSecretIconDefaultDuotone, UserSecretIconLight as UserSecretIconLightDuotone, UserSecretIconRegular as UserSecretIconRegularDuotone, UserSecretIconThin as UserSecretIconThinDuotone } from "../static/duotone/u.js";
import { UserSecretIconLight as UserSecretIconLightSharp, UserSecretIconRegular as UserSecretIconRegularSharp, UserSecretIconSolid as UserSecretIconSolidSharp, UserSecretIconThin as UserSecretIconThinSharp } from "../static/sharp/u.js";
import { UserSecretIconLight as UserSecretIconLightSharpDuotone, UserSecretIconRegular as UserSecretIconRegularSharpDuotone, UserSecretIconSolid as UserSecretIconSolidSharpDuotone, UserSecretIconThin as UserSecretIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserSecretIconLightClassic,
    "regular": UserSecretIconRegularClassic,
    "solid": UserSecretIconSolidClassic,
    "thin": UserSecretIconThinClassic,
  },
  "duotone": {
    "default": UserSecretIconDefaultDuotone,
    "light": UserSecretIconLightDuotone,
    "regular": UserSecretIconRegularDuotone,
    "thin": UserSecretIconThinDuotone,
  },
  "sharp": {
    "light": UserSecretIconLightSharp,
    "regular": UserSecretIconRegularSharp,
    "solid": UserSecretIconSolidSharp,
    "thin": UserSecretIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserSecretIconLightSharpDuotone,
    "regular": UserSecretIconRegularSharpDuotone,
    "solid": UserSecretIconSolidSharpDuotone,
    "thin": UserSecretIconThinSharpDuotone,
  },
};

export const UserSecretIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
