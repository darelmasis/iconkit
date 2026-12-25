import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BooksIconLight as BooksIconLightClassic, BooksIconRegular as BooksIconRegularClassic, BooksIconSolid as BooksIconSolidClassic, BooksIconThin as BooksIconThinClassic } from "../static/classic/b.js";
import { BooksIconDefault as BooksIconDefaultDuotone, BooksIconLight as BooksIconLightDuotone, BooksIconRegular as BooksIconRegularDuotone, BooksIconThin as BooksIconThinDuotone } from "../static/duotone/b.js";
import { BooksIconLight as BooksIconLightSharp, BooksIconRegular as BooksIconRegularSharp, BooksIconSolid as BooksIconSolidSharp, BooksIconThin as BooksIconThinSharp } from "../static/sharp/b.js";
import { BooksIconLight as BooksIconLightSharpDuotone, BooksIconRegular as BooksIconRegularSharpDuotone, BooksIconSolid as BooksIconSolidSharpDuotone, BooksIconThin as BooksIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BooksIconLightClassic,
    "regular": BooksIconRegularClassic,
    "solid": BooksIconSolidClassic,
    "thin": BooksIconThinClassic,
  },
  "duotone": {
    "default": BooksIconDefaultDuotone,
    "light": BooksIconLightDuotone,
    "regular": BooksIconRegularDuotone,
    "thin": BooksIconThinDuotone,
  },
  "sharp": {
    "light": BooksIconLightSharp,
    "regular": BooksIconRegularSharp,
    "solid": BooksIconSolidSharp,
    "thin": BooksIconThinSharp,
  },
  "sharp-duotone": {
    "light": BooksIconLightSharpDuotone,
    "regular": BooksIconRegularSharpDuotone,
    "solid": BooksIconSolidSharpDuotone,
    "thin": BooksIconThinSharpDuotone,
  },
};

export const BooksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
