import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSleddingIconLight as PersonSleddingIconLightClassic, PersonSleddingIconRegular as PersonSleddingIconRegularClassic, PersonSleddingIconSolid as PersonSleddingIconSolidClassic, PersonSleddingIconThin as PersonSleddingIconThinClassic } from "../static/classic/p.js";
import { PersonSleddingIconDefault as PersonSleddingIconDefaultDuotone, PersonSleddingIconLight as PersonSleddingIconLightDuotone, PersonSleddingIconRegular as PersonSleddingIconRegularDuotone, PersonSleddingIconThin as PersonSleddingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSleddingIconLight as PersonSleddingIconLightSharp, PersonSleddingIconRegular as PersonSleddingIconRegularSharp, PersonSleddingIconSolid as PersonSleddingIconSolidSharp, PersonSleddingIconThin as PersonSleddingIconThinSharp } from "../static/sharp/p.js";
import { PersonSleddingIconLight as PersonSleddingIconLightSharpDuotone, PersonSleddingIconRegular as PersonSleddingIconRegularSharpDuotone, PersonSleddingIconSolid as PersonSleddingIconSolidSharpDuotone, PersonSleddingIconThin as PersonSleddingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSleddingIconLightClassic,
    "regular": PersonSleddingIconRegularClassic,
    "solid": PersonSleddingIconSolidClassic,
    "thin": PersonSleddingIconThinClassic,
  },
  "duotone": {
    "default": PersonSleddingIconDefaultDuotone,
    "light": PersonSleddingIconLightDuotone,
    "regular": PersonSleddingIconRegularDuotone,
    "thin": PersonSleddingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSleddingIconLightSharp,
    "regular": PersonSleddingIconRegularSharp,
    "solid": PersonSleddingIconSolidSharp,
    "thin": PersonSleddingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSleddingIconLightSharpDuotone,
    "regular": PersonSleddingIconRegularSharpDuotone,
    "solid": PersonSleddingIconSolidSharpDuotone,
    "thin": PersonSleddingIconThinSharpDuotone,
  },
};

export const PersonSleddingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
