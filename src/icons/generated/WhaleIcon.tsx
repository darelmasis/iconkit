import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WhaleIconLight as WhaleIconLightClassic, WhaleIconRegular as WhaleIconRegularClassic, WhaleIconSolid as WhaleIconSolidClassic, WhaleIconThin as WhaleIconThinClassic } from "../static/classic/w.js";
import { WhaleIconDefault as WhaleIconDefaultDuotone, WhaleIconLight as WhaleIconLightDuotone, WhaleIconRegular as WhaleIconRegularDuotone, WhaleIconThin as WhaleIconThinDuotone } from "../static/duotone/w.js";
import { WhaleIconLight as WhaleIconLightSharp, WhaleIconRegular as WhaleIconRegularSharp, WhaleIconSolid as WhaleIconSolidSharp, WhaleIconThin as WhaleIconThinSharp } from "../static/sharp/w.js";
import { WhaleIconLight as WhaleIconLightSharpDuotone, WhaleIconRegular as WhaleIconRegularSharpDuotone, WhaleIconSolid as WhaleIconSolidSharpDuotone, WhaleIconThin as WhaleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WhaleIconLightClassic,
    "regular": WhaleIconRegularClassic,
    "solid": WhaleIconSolidClassic,
    "thin": WhaleIconThinClassic,
  },
  "duotone": {
    "default": WhaleIconDefaultDuotone,
    "light": WhaleIconLightDuotone,
    "regular": WhaleIconRegularDuotone,
    "thin": WhaleIconThinDuotone,
  },
  "sharp": {
    "light": WhaleIconLightSharp,
    "regular": WhaleIconRegularSharp,
    "solid": WhaleIconSolidSharp,
    "thin": WhaleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WhaleIconLightSharpDuotone,
    "regular": WhaleIconRegularSharpDuotone,
    "solid": WhaleIconSolidSharpDuotone,
    "thin": WhaleIconThinSharpDuotone,
  },
};

export const WhaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
