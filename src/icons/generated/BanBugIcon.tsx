import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BanBugIconLight as BanBugIconLightClassic, BanBugIconRegular as BanBugIconRegularClassic, BanBugIconSolid as BanBugIconSolidClassic, BanBugIconThin as BanBugIconThinClassic } from "../static/classic/b.js";
import { BanBugIconDefault as BanBugIconDefaultDuotone, BanBugIconLight as BanBugIconLightDuotone, BanBugIconRegular as BanBugIconRegularDuotone, BanBugIconThin as BanBugIconThinDuotone } from "../static/duotone/b.js";
import { BanBugIconLight as BanBugIconLightSharp, BanBugIconRegular as BanBugIconRegularSharp, BanBugIconSolid as BanBugIconSolidSharp, BanBugIconThin as BanBugIconThinSharp } from "../static/sharp/b.js";
import { BanBugIconLight as BanBugIconLightSharpDuotone, BanBugIconRegular as BanBugIconRegularSharpDuotone, BanBugIconSolid as BanBugIconSolidSharpDuotone, BanBugIconThin as BanBugIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BanBugIconLightClassic,
    "regular": BanBugIconRegularClassic,
    "solid": BanBugIconSolidClassic,
    "thin": BanBugIconThinClassic,
  },
  "duotone": {
    "default": BanBugIconDefaultDuotone,
    "light": BanBugIconLightDuotone,
    "regular": BanBugIconRegularDuotone,
    "thin": BanBugIconThinDuotone,
  },
  "sharp": {
    "light": BanBugIconLightSharp,
    "regular": BanBugIconRegularSharp,
    "solid": BanBugIconSolidSharp,
    "thin": BanBugIconThinSharp,
  },
  "sharp-duotone": {
    "light": BanBugIconLightSharpDuotone,
    "regular": BanBugIconRegularSharpDuotone,
    "solid": BanBugIconSolidSharpDuotone,
    "thin": BanBugIconThinSharpDuotone,
  },
};

export const BanBugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
