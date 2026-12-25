import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheatAwnCircleExclamationIconLight as WheatAwnCircleExclamationIconLightClassic, WheatAwnCircleExclamationIconRegular as WheatAwnCircleExclamationIconRegularClassic, WheatAwnCircleExclamationIconSolid as WheatAwnCircleExclamationIconSolidClassic, WheatAwnCircleExclamationIconThin as WheatAwnCircleExclamationIconThinClassic } from "../static/classic/w.js";
import { WheatAwnCircleExclamationIconDefault as WheatAwnCircleExclamationIconDefaultDuotone, WheatAwnCircleExclamationIconLight as WheatAwnCircleExclamationIconLightDuotone, WheatAwnCircleExclamationIconRegular as WheatAwnCircleExclamationIconRegularDuotone, WheatAwnCircleExclamationIconThin as WheatAwnCircleExclamationIconThinDuotone } from "../static/duotone/w.js";
import { WheatAwnCircleExclamationIconLight as WheatAwnCircleExclamationIconLightSharp, WheatAwnCircleExclamationIconRegular as WheatAwnCircleExclamationIconRegularSharp, WheatAwnCircleExclamationIconSolid as WheatAwnCircleExclamationIconSolidSharp, WheatAwnCircleExclamationIconThin as WheatAwnCircleExclamationIconThinSharp } from "../static/sharp/w.js";
import { WheatAwnCircleExclamationIconLight as WheatAwnCircleExclamationIconLightSharpDuotone, WheatAwnCircleExclamationIconRegular as WheatAwnCircleExclamationIconRegularSharpDuotone, WheatAwnCircleExclamationIconSolid as WheatAwnCircleExclamationIconSolidSharpDuotone, WheatAwnCircleExclamationIconThin as WheatAwnCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WheatAwnCircleExclamationIconLightClassic,
    "regular": WheatAwnCircleExclamationIconRegularClassic,
    "solid": WheatAwnCircleExclamationIconSolidClassic,
    "thin": WheatAwnCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": WheatAwnCircleExclamationIconDefaultDuotone,
    "light": WheatAwnCircleExclamationIconLightDuotone,
    "regular": WheatAwnCircleExclamationIconRegularDuotone,
    "thin": WheatAwnCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": WheatAwnCircleExclamationIconLightSharp,
    "regular": WheatAwnCircleExclamationIconRegularSharp,
    "solid": WheatAwnCircleExclamationIconSolidSharp,
    "thin": WheatAwnCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheatAwnCircleExclamationIconLightSharpDuotone,
    "regular": WheatAwnCircleExclamationIconRegularSharpDuotone,
    "solid": WheatAwnCircleExclamationIconSolidSharpDuotone,
    "thin": WheatAwnCircleExclamationIconThinSharpDuotone,
  },
};

export const WheatAwnCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
