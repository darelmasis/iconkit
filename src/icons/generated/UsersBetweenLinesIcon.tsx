import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersBetweenLinesIconLight as UsersBetweenLinesIconLightClassic, UsersBetweenLinesIconRegular as UsersBetweenLinesIconRegularClassic, UsersBetweenLinesIconSolid as UsersBetweenLinesIconSolidClassic, UsersBetweenLinesIconThin as UsersBetweenLinesIconThinClassic } from "../static/classic/u.js";
import { UsersBetweenLinesIconDefault as UsersBetweenLinesIconDefaultDuotone, UsersBetweenLinesIconLight as UsersBetweenLinesIconLightDuotone, UsersBetweenLinesIconRegular as UsersBetweenLinesIconRegularDuotone, UsersBetweenLinesIconThin as UsersBetweenLinesIconThinDuotone } from "../static/duotone/u.js";
import { UsersBetweenLinesIconLight as UsersBetweenLinesIconLightSharp, UsersBetweenLinesIconRegular as UsersBetweenLinesIconRegularSharp, UsersBetweenLinesIconSolid as UsersBetweenLinesIconSolidSharp, UsersBetweenLinesIconThin as UsersBetweenLinesIconThinSharp } from "../static/sharp/u.js";
import { UsersBetweenLinesIconLight as UsersBetweenLinesIconLightSharpDuotone, UsersBetweenLinesIconRegular as UsersBetweenLinesIconRegularSharpDuotone, UsersBetweenLinesIconSolid as UsersBetweenLinesIconSolidSharpDuotone, UsersBetweenLinesIconThin as UsersBetweenLinesIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersBetweenLinesIconLightClassic,
    "regular": UsersBetweenLinesIconRegularClassic,
    "solid": UsersBetweenLinesIconSolidClassic,
    "thin": UsersBetweenLinesIconThinClassic,
  },
  "duotone": {
    "default": UsersBetweenLinesIconDefaultDuotone,
    "light": UsersBetweenLinesIconLightDuotone,
    "regular": UsersBetweenLinesIconRegularDuotone,
    "thin": UsersBetweenLinesIconThinDuotone,
  },
  "sharp": {
    "light": UsersBetweenLinesIconLightSharp,
    "regular": UsersBetweenLinesIconRegularSharp,
    "solid": UsersBetweenLinesIconSolidSharp,
    "thin": UsersBetweenLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersBetweenLinesIconLightSharpDuotone,
    "regular": UsersBetweenLinesIconRegularSharpDuotone,
    "solid": UsersBetweenLinesIconSolidSharpDuotone,
    "thin": UsersBetweenLinesIconThinSharpDuotone,
  },
};

export const UsersBetweenLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
