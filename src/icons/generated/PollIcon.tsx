import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PollIconLight as PollIconLightClassic, PollIconRegular as PollIconRegularClassic, PollIconSolid as PollIconSolidClassic, PollIconThin as PollIconThinClassic } from "../static/classic/p.js";
import { PollIconDefault as PollIconDefaultDuotone, PollIconLight as PollIconLightDuotone, PollIconRegular as PollIconRegularDuotone, PollIconThin as PollIconThinDuotone } from "../static/duotone/p.js";
import { PollIconLight as PollIconLightSharp, PollIconRegular as PollIconRegularSharp, PollIconSolid as PollIconSolidSharp, PollIconThin as PollIconThinSharp } from "../static/sharp/p.js";
import { PollIconLight as PollIconLightSharpDuotone, PollIconRegular as PollIconRegularSharpDuotone, PollIconSolid as PollIconSolidSharpDuotone, PollIconThin as PollIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PollIconLightClassic,
    "regular": PollIconRegularClassic,
    "solid": PollIconSolidClassic,
    "thin": PollIconThinClassic,
  },
  "duotone": {
    "default": PollIconDefaultDuotone,
    "light": PollIconLightDuotone,
    "regular": PollIconRegularDuotone,
    "thin": PollIconThinDuotone,
  },
  "sharp": {
    "light": PollIconLightSharp,
    "regular": PollIconRegularSharp,
    "solid": PollIconSolidSharp,
    "thin": PollIconThinSharp,
  },
  "sharp-duotone": {
    "light": PollIconLightSharpDuotone,
    "regular": PollIconRegularSharpDuotone,
    "solid": PollIconSolidSharpDuotone,
    "thin": PollIconThinSharpDuotone,
  },
};

export const PollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
