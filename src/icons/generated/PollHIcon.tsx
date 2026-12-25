import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PollHIconLight as PollHIconLightClassic, PollHIconRegular as PollHIconRegularClassic, PollHIconSolid as PollHIconSolidClassic, PollHIconThin as PollHIconThinClassic } from "../static/classic/p.js";
import { PollHIconDefault as PollHIconDefaultDuotone, PollHIconLight as PollHIconLightDuotone, PollHIconRegular as PollHIconRegularDuotone, PollHIconThin as PollHIconThinDuotone } from "../static/duotone/p.js";
import { PollHIconLight as PollHIconLightSharp, PollHIconRegular as PollHIconRegularSharp, PollHIconSolid as PollHIconSolidSharp, PollHIconThin as PollHIconThinSharp } from "../static/sharp/p.js";
import { PollHIconLight as PollHIconLightSharpDuotone, PollHIconRegular as PollHIconRegularSharpDuotone, PollHIconSolid as PollHIconSolidSharpDuotone, PollHIconThin as PollHIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PollHIconLightClassic,
    "regular": PollHIconRegularClassic,
    "solid": PollHIconSolidClassic,
    "thin": PollHIconThinClassic,
  },
  "duotone": {
    "default": PollHIconDefaultDuotone,
    "light": PollHIconLightDuotone,
    "regular": PollHIconRegularDuotone,
    "thin": PollHIconThinDuotone,
  },
  "sharp": {
    "light": PollHIconLightSharp,
    "regular": PollHIconRegularSharp,
    "solid": PollHIconSolidSharp,
    "thin": PollHIconThinSharp,
  },
  "sharp-duotone": {
    "light": PollHIconLightSharpDuotone,
    "regular": PollHIconRegularSharpDuotone,
    "solid": PollHIconSolidSharpDuotone,
    "thin": PollHIconThinSharpDuotone,
  },
};

export const PollHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
